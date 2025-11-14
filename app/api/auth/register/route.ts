
import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { prisma } from '../../../lib/prisma';
import { signToken } from '../../../lib/auth';

const registerSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  emergencyContact1: z.string(),
  emergencyContact2: z.string(),
  emergencyContact3: z.string(),
  emergencyContact4: z.string(),
  emergencyContact5: z.string(),
  medicalConditions: z.string().optional(),
  bloodGroup: z.enum(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    console.log(body)
    const validatedData = registerSchema.parse(body);

    // Check if user exists
    const existingUser = await prisma.user.findUnique({
      where: { email: validatedData.email },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: 'Email already registered' },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(validatedData.password, 10);

    // Create user
    const user = await prisma.user.create({
      data: {
        fullName: validatedData.fullName,
        email: validatedData.email,
        password: hashedPassword,
        emergencyContact1: validatedData.emergencyContact1,
        emergencyContact2: validatedData.emergencyContact2,
        emergencyContact3: validatedData.emergencyContact3,
        emergencyContact4: validatedData.emergencyContact4,
        emergencyContact5: validatedData.emergencyContact5,
        medicalConditions: validatedData.medicalConditions || null,
        bloodGroup: validatedData.bloodGroup,
      },
    });

    // Generate JWT
    const token = signToken({ userId: user.id, email: user.email });

    // Set cookie
    const response = NextResponse.json(
      { message: 'Registration successful', userId: user.id },
      { status: 201 }
    );

    response.cookies.set('auth-token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      );
    }
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: error.message || 'Registration failed' },
      { status: 500 }
    );
  }
}