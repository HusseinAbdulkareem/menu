-- CreateEnum
CREATE TYPE "DeviceType" AS ENUM ('mobile', 'tablet', 'desktop', 'unknown');

-- CreateTable
CREATE TABLE "menu_visits" (
    "id" TEXT NOT NULL,
    "restaurantId" TEXT NOT NULL,
    "restaurantSlug" TEXT NOT NULL,
    "visitedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "dateKey" TEXT NOT NULL,
    "deviceType" "DeviceType" NOT NULL DEFAULT 'unknown',
    "userAgent" TEXT,
    "ipHash" TEXT,
    "referrer" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "menu_visits_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "menu_visits_restaurantId_idx" ON "menu_visits"("restaurantId");

-- CreateIndex
CREATE INDEX "menu_visits_restaurantId_dateKey_idx" ON "menu_visits"("restaurantId", "dateKey");

-- CreateIndex
CREATE INDEX "menu_visits_restaurantId_visitedAt_idx" ON "menu_visits"("restaurantId", "visitedAt");

-- AddForeignKey
ALTER TABLE "menu_visits" ADD CONSTRAINT "menu_visits_restaurantId_fkey" FOREIGN KEY ("restaurantId") REFERENCES "restaurants"("id") ON DELETE CASCADE ON UPDATE CASCADE;
