-- CreateEnum
CREATE TYPE "FeaturedType" AS ENUM ('none', 'chef_choice', 'most_ordered');

-- AlterTable
ALTER TABLE "products" ADD COLUMN     "featuredType" "FeaturedType" NOT NULL DEFAULT 'none';
