// lib/whatsapp360.ts
import axios from 'axios';

const inFlight = new Set<string>();
const API_URL = 'https://waba.360dialog.io/v1/messages';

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

  const time = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
  const googleMapsUrl = `https://maps.google.com/?q=${latitude},${longitude}`;

  const message = `EMERGENCY ALERT 
${name} has triggered an SOS!
Medical: ${medicalConditions || 'None'}
Blood Group: ${bloodGroup}
Location: ${googleMapsUrl}
Time: ${time}`;

  console.log('=== SENDING WHATSAPP (360Dialog) ===');
  console.log('To:', `whatsapp:${phoneNumber}`);
  console.log('Message:', message);
  console.log('====================================');

  const payload = {
    to: phoneNumber,
    type: 'text',
    text: { body: message },
  };

  let attempt = 0;
  const MAX_RETRIES = 3;

  while (true) {
    try {
      const response = await axios.post(API_URL, payload, {
        headers: {
          'D360-API-KEY': process.env.D360_API_KEY!,
          'Content-Type': 'application/json',
        },
      });

      console.log('Message sent! ID:', response.data.messages[0]?.id);

      if (!_force) {
        await new Promise((r) => setTimeout(r, 4000)); // 4s delay
      }

      inFlight.delete(normalized);
      return { success: true };
    } catch (error: any) {
      attempt++;
      const isRateLimit = error.response?.status === 429;

      console.error(`360Dialog Error (attempt ${attempt})`, {
        status: error.response?.status,
        data: error.response?.data,
      });

      if (isRateLimit && attempt < MAX_RETRIES) {
        const delay = 3000 * 2 ** (attempt - 1);
        console.log(`Rate limited – retrying in ${delay / 1000}s`);
        await new Promise((r) => setTimeout(r, delay));
        continue;
      }

      inFlight.delete(normalized);
      return { success: false, error: error.message };
    }
  }
}