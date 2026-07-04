-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('super_admin', 'admin');

-- CreateEnum
CREATE TYPE "RestaurantStatus" AS ENUM ('active', 'suspended');

-- AlterTable
ALTER TABLE "restaurants" ADD COLUMN     "status" "RestaurantStatus" NOT NULL DEFAULT 'active';

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "role" "UserRole" NOT NULL DEFAULT 'admin';

-- CreateIndex
CREATE INDEX "restaurants_status_idx" ON "restaurants"("status");

-- CreateIndex
CREATE INDEX "users_role_idx" ON "users"("role");
