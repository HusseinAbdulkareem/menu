-- AlterTable
ALTER TABLE "restaurants" ADD COLUMN     "closedDays" JSONB,
ADD COLUMN     "closingTime" TEXT,
ADD COLUMN     "openingTime" TEXT,
ADD COLUMN     "timezone" TEXT DEFAULT 'Asia/Baghdad';
