/*
  Warnings:

  - You are about to drop the column `emergencyEmail1` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `emergencyEmail2` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `emergencyEmail3` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `emergencyEmail4` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `emergencyEmail5` on the `users` table. All the data in the column will be lost.
  - Added the required column `emergencyContact1` to the `users` table without a default value. This is not possible if the table is not empty.
  - Added the required column `emergencyContact2` to the `users` table without a default value. This is not possible if the table is not empty.
  - Added the required column `emergencyContact3` to the `users` table without a default value. This is not possible if the table is not empty.
  - Added the required column `emergencyContact4` to the `users` table without a default value. This is not possible if the table is not empty.
  - Added the required column `emergencyContact5` to the `users` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `users` table without a default value. This is not possible if the table is not empty.
  - Made the column `bloodGroup` on table `users` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "users" DROP COLUMN "emergencyEmail1",
DROP COLUMN "emergencyEmail2",
DROP COLUMN "emergencyEmail3",
DROP COLUMN "emergencyEmail4",
DROP COLUMN "emergencyEmail5",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "emergencyContact1" TEXT NOT NULL,
ADD COLUMN     "emergencyContact2" TEXT NOT NULL,
ADD COLUMN     "emergencyContact3" TEXT NOT NULL,
ADD COLUMN     "emergencyContact4" TEXT NOT NULL,
ADD COLUMN     "emergencyContact5" TEXT NOT NULL,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL,
ALTER COLUMN "bloodGroup" SET NOT NULL;
