-- CreateEnum
CREATE TYPE "AvailabilityMode" AS ENUM ('always', 'scheduled');

-- AlterTable
ALTER TABLE "categories" ADD COLUMN     "availabilityMode" "AvailabilityMode" NOT NULL DEFAULT 'always',
ADD COLUMN     "availableFrom" TEXT,
ADD COLUMN     "availableTo" TEXT;
