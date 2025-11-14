import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function sendSOSEmail(
  to: string,
  userName: string,
  medicalConditions: string | null,
  bloodGroup: string,
  latitude: number,
  longitude: number
) {
  const googleMapsLink = `https://maps.google.com/?q=${latitude},${longitude}`;
  const currentTime = new Date().toLocaleString();

  const emailContent = `
🚨 EMERGENCY ALERT 🚨

${userName} has triggered an SOS!

Medical Conditions: ${medicalConditions || 'None'}
Blood Group: ${bloodGroup}

Location: ${googleMapsLink}

Time: ${currentTime}

This is an automated emergency alert. Please respond immediately.
  `.trim();

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: to,
      subject: `🚨 EMERGENCY ALERT - ${userName} needs help!`,
      text: emailContent,
    });
    return true;
  } catch (error) {
    console.error('Email send error:', error);
    return false;
  }
}