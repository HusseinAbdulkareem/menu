-- CreateTable
CREATE TABLE "product_extra_groups" (
    "id" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "nameAr" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "isRequired" BOOLEAN NOT NULL DEFAULT false,
    "minSelections" INTEGER NOT NULL DEFAULT 0,
    "maxSelections" INTEGER NOT NULL DEFAULT 1,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "product_extra_groups_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "product_extras" (
    "id" TEXT NOT NULL,
    "groupId" TEXT NOT NULL,
    "nameAr" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "price" DECIMAL(10,2) NOT NULL DEFAULT 0,
    "isAvailable" BOOLEAN NOT NULL DEFAULT true,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "product_extras_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "product_extra_groups_productId_idx" ON "product_extra_groups"("productId");

-- CreateIndex
CREATE INDEX "product_extra_groups_productId_sortOrder_idx" ON "product_extra_groups"("productId", "sortOrder");

-- CreateIndex
CREATE INDEX "product_extras_groupId_idx" ON "product_extras"("groupId");

-- CreateIndex
CREATE INDEX "product_extras_groupId_sortOrder_idx" ON "product_extras"("groupId", "sortOrder");

-- AddForeignKey
ALTER TABLE "product_extra_groups" ADD CONSTRAINT "product_extra_groups_productId_fkey" FOREIGN KEY ("productId") REFERENCES "products"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "product_extras" ADD CONSTRAINT "product_extras_groupId_fkey" FOREIGN KEY ("groupId") REFERENCES "product_extra_groups"("id") ON DELETE CASCADE ON UPDATE CASCADE;
