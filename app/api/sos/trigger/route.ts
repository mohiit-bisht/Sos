import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '../../../lib/prisma';
import { getCurrentUser } from '../../../lib/auth';
import { sendSOSEmail } from '../../../lib/email';

const sosSchema = z.object({
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
});

export async function POST(request: NextRequest) {
  try {
    // Verify authentication
    const currentUser = await getCurrentUser();
    if (!currentUser) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { latitude, longitude } = sosSchema.parse(body);

    // Get user data
    const user = await prisma.user.findUnique({
      where: { id: currentUser.userId },
    });

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Rate limiting: Check last SOS trigger (5 minutes)
    if (user.lastSOSTrigger) {
      const timeSinceLastSOS = Date.now() - user.lastSOSTrigger.getTime();
      const fiveMinutesInMs = 5 * 60 * 1000;

      if (timeSinceLastSOS < fiveMinutesInMs) {
        const waitTime = Math.ceil((fiveMinutesInMs - timeSinceLastSOS) / 1000);
        return NextResponse.json(
          { error: `Please wait ${waitTime} seconds before triggering SOS again` },
          { status: 429 }
        );
      }
    }

    // Create SOS alert record
    const sosAlert = await prisma.sOSAlert.create({
      data: {
        userId: user.id,
        latitude,
        longitude,
      },
    });

    // Send emails to all 5 emergency contacts
    const contacts = [
      user.emergencyContact1,
      user.emergencyContact2,
      user.emergencyContact3,
      user.emergencyContact4,
      user.emergencyContact5,
    ];

    let successCount = 0;
    const emailPromises = contacts.map(async (contact) => {
      const success = await sendSOSEmail(
        contact,
        user.fullName,
        user.medicalConditions,
        user.bloodGroup,
        latitude,
        longitude
      );
      if (success) successCount++;
      return success;
    });

    await Promise.all(emailPromises);

    // Update last SOS trigger time and message count
    await prisma.user.update({
      where: { id: user.id },
      data: { lastSOSTrigger: new Date() },
    });

    await prisma.sOSAlert.update({
      where: { id: sosAlert.id },
      data: { messagesSent: successCount },
    });

    return NextResponse.json({
      message: 'SOS triggered successfully',
      emailsSent: successCount,
      totalContacts: contacts.length,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid location data' },
        { status: 400 }
      );
    }
    console.error('SOS trigger error:', error);
    return NextResponse.json(
      { error: 'Failed to trigger SOS' },
      { status: 500 }
    );
  }
}
