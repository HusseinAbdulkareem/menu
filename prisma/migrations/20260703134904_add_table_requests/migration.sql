-- CreateEnum
CREATE TYPE "TableRequestType" AS ENUM ('waiter', 'water', 'bill', 'help');

-- CreateEnum
CREATE TYPE "TableRequestStatus" AS ENUM ('pending', 'in_progress', 'completed');

-- CreateTable
CREATE TABLE "table_requests" (
    "id" TEXT NOT NULL,
    "restaurantId" TEXT NOT NULL,
    "tableId" TEXT NOT NULL,
    "type" "TableRequestType" NOT NULL,
    "status" "TableRequestStatus" NOT NULL DEFAULT 'pending',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "completedAt" TIMESTAMP(3),

    CONSTRAINT "table_requests_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "table_requests_restaurantId_idx" ON "table_requests"("restaurantId");

-- CreateIndex
CREATE INDEX "table_requests_tableId_idx" ON "table_requests"("tableId");

-- CreateIndex
CREATE INDEX "table_requests_status_idx" ON "table_requests"("status");

-- CreateIndex
CREATE INDEX "table_requests_createdAt_idx" ON "table_requests"("createdAt");

-- CreateIndex
CREATE INDEX "table_requests_restaurantId_status_idx" ON "table_requests"("restaurantId", "status");

-- AddForeignKey
ALTER TABLE "table_requests" ADD CONSTRAINT "table_requests_restaurantId_fkey" FOREIGN KEY ("restaurantId") REFERENCES "restaurants"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "table_requests" ADD CONSTRAINT "table_requests_tableId_fkey" FOREIGN KEY ("tableId") REFERENCES "tables"("id") ON DELETE CASCADE ON UPDATE CASCADE;
