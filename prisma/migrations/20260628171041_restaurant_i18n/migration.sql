/*
  Warnings:

  - You are about to drop the column `description` on the `restaurants` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `restaurants` table. All the data in the column will be lost.
  - Added the required column `nameAr` to the `restaurants` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nameEn` to the `restaurants` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "restaurants" DROP COLUMN "description",
DROP COLUMN "name",
ADD COLUMN     "descriptionAr" TEXT,
ADD COLUMN     "descriptionEn" TEXT,
ADD COLUMN     "nameAr" TEXT NOT NULL,
ADD COLUMN     "nameEn" TEXT NOT NULL;
