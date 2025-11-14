// src/lib/validation.ts
import { z } from 'zod'

// Email validation for emergency contacts
const emailSchema = z.string().email('Invalid email address')

export const registerSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  emergencyContact1: emailSchema,
  emergencyContact2: emailSchema,
  emergencyContact3: emailSchema,
  emergencyContact4: emailSchema,
  emergencyContact5: emailSchema,
  medicalConditions: z.string().optional(),
  bloodGroup: z.enum(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'])
})

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required')
})

export const sosSchema = z.object({
  latitude: z.number(),
  longitude: z.number()
})