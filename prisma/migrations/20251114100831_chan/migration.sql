/*
  Warnings:

  - You are about to drop the column `createdAt` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `emergencyContact1` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `emergencyContact2` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `emergencyContact3` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `emergencyContact4` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `emergencyContact5` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `users` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "users" DROP COLUMN "createdAt",
DROP COLUMN "emergencyContact1",
DROP COLUMN "emergencyContact2",
DROP COLUMN "emergencyContact3",
DROP COLUMN "emergencyContact4",
DROP COLUMN "emergencyContact5",
DROP COLUMN "updatedAt",
ADD COLUMN     "emergencyEmail1" TEXT,
ADD COLUMN     "emergencyEmail2" TEXT,
ADD COLUMN     "emergencyEmail3" TEXT,
ADD COLUMN     "emergencyEmail4" TEXT,
ADD COLUMN     "emergencyEmail5" TEXT,
ALTER COLUMN "bloodGroup" DROP NOT NULL;
