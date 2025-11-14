// lib/vonage.ts
import { Vonage } from '@vonage/server-sdk';

// Initialize Vonage client
const vonage = new Vonage({
  apiKey: process.env.VONAGE_API_KEY!,
  apiSecret: process.env.VONAGE_API_SECRET!,
});

// In-memory deduplication
const inFlight = new Set<string>();

export async function sendWhatsAppSOS(
  phoneNumber: string,
  name: string,
  medicalConditions: string,
  bloodGroup: string,
  latitude: number,
  longitude: number,
  _force = false
): Promise<{ success: true } | { success: false; error: string }> {
  const normalized = phoneNumber.replace(/^\+/, '');
  if (inFlight.has(normalized)) {
    console.warn(`Skipping duplicate send to ${normalized}`);
    return { success: true };
  }
  inFlight.add(normalized);

  const time = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
  });
  const googleMapsUrl = `https://maps.google.com/?q=${latitude},${longitude}`;

  const message = `EMERGENCY ALERT 
${name} has triggered an SOS!
Medical: ${medicalConditions || 'None'}
Blood Group: ${bloodGroup}
Location: ${googleMapsUrl}
Time: ${time}`;

  console.log('=== SENDING WHATSAPP (Vonage) ===');
  console.log('From:', 'Vonage Sandbox');
  console.log('To:', `whatsapp:${phoneNumber}`);
  console.log('Message:', message);
  console.log('==================================');

  const MAX_RETRIES = 3;
  let attempt = 0;

  while (true) {
    try {
      const response = await vonage.messages.send({
        from: 'Vonage',
        to: `whatsapp:${phoneNumber}`,
        message_type: 'text',
        text: message,
        channel: 'whatsapp',
      });

      console.log('Message sent! UUID:', response.message_uuid);

      // Enforce sandbox rate: 1 msg every 4 seconds
      if (!_force) {
        await new Promise((r) => setTimeout(r, 4000));
      }

      inFlight.delete(normalized);
      return { success: true };
    } catch (error: any) {
      attempt++;
      const isRateLimit = error.status === 429 || error.code === 429;

      console.error(`Vonage Error (attempt ${attempt}/${MAX_RETRIES})`, {
        message: error.message,
        code: error.code,
        status: error.status,
      });

      if (isRateLimit && attempt < MAX_RETRIES) {
        const backoffMs = 3000 * 2 ** (attempt - 1);
        console.log(`Rate limited – retrying in ${backoffMs / 1000}s`);
        await new Promise((r) => setTimeout(r, backoffMs));
        continue;
      }

      inFlight.delete(normalized);
      return { success: false, error: error.message || 'Failed to send message' };
    }
  }
}