import type { FeaturedType } from "@prisma/client";
import { prisma } from "../../database";

interface ProductFilters {
  search?: string;
  categoryId?: string;
  featured?: boolean;
  available?: boolean;
}

type ProductCreateData = {
  restaurantId: string;
  categoryId?: string | null;
  nameAr: string;
  nameEn: string;
  descriptionAr?: string | null;
  descriptionEn?: string | null;
  price: number;
  image?: string | null;
  isAvailable?: boolean;
  isFeatured?: boolean;
  featuredType?: FeaturedType;
};

type ProductUpdateData = {
  nameAr?: string;
  nameEn?: string;
  descriptionAr?: string | null;
  descriptionEn?: string | null;
  price?: number;
  image?: string | null;
  categoryId?: string | null;
  isAvailable?: boolean;
  isFeatured?: boolean;
  featuredType?: FeaturedType;
};

export const productsRepository = {
  findAllByRestaurant: (restaurantId: string, filters: ProductFilters = {}) =>
    prisma.product.findMany({
      where: {
        restaurantId,
        ...(filters.search
          ? {
              OR: [
                { nameAr: { contains: filters.search, mode: "insensitive" } },
                { nameEn: { contains: filters.search, mode: "insensitive" } },
                { descriptionAr: { contains: filters.search, mode: "insensitive" } },
                { descriptionEn: { contains: filters.search, mode: "insensitive" } },
              ],
            }
          : {}),
        ...(filters.categoryId !== undefined ? { categoryId: filters.categoryId } : {}),
        ...(filters.featured !== undefined ? { isFeatured: filters.featured } : {}),
        ...(filters.available !== undefined ? { isAvailable: filters.available } : {}),
      },
      orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
    }),

  findById: (id: string) =>
    prisma.product.findUnique({ where: { id } }),

  create: (data: ProductCreateData) =>
    prisma.product.create({ data }),

  update: (id: string, data: ProductUpdateData) =>
    prisma.product.update({ where: { id }, data }),

  delete: (id: string) =>
    prisma.product.delete({ where: { id } }),
};
