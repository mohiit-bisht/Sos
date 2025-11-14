export interface User {
  id: string;
  fullName: string;
  email: string;
  emergencyContact1: string;
  emergencyContact2: string;
  emergencyContact3: string;
  emergencyContact4: string;
  emergencyContact5: string;
  medicalConditions: string | null;
  bloodGroup: string;
  lastSOSTrigger: Date | null;
}

export interface JWTPayload {
  userId: string;
  email: string;
}