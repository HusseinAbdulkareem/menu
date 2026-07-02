import type { AvailabilityMode } from "@prisma/client";
import { prisma } from "../../database";

type CategoryAvailabilityData = {
  availabilityMode?: AvailabilityMode;
  availableFrom?: string | null;
  availableTo?: string | null;
};

export const categoriesRepository = {
  findAllByRestaurant: (restaurantId: string) =>
    prisma.category.findMany({
      where: { restaurantId },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    }),

  findById: (id: string) =>
    prisma.category.findUnique({ where: { id } }),

  findDuplicateInRestaurant: (
    nameAr: string,
    nameEn: string,
    restaurantId: string,
    excludeId?: string,
  ) =>
    prisma.category.findFirst({
      where: {
        restaurantId,
        id: excludeId ? { not: excludeId } : undefined,
        OR: [{ nameAr }, { nameEn }],
      },
      select: { id: true, nameAr: true, nameEn: true },
    }),

  create: (
    data: { nameAr: string; nameEn: string; sortOrder?: number; restaurantId: string } & CategoryAvailabilityData,
  ) => prisma.category.create({ data }),

  update: (
    id: string,
    data: { nameAr?: string; nameEn?: string; sortOrder?: number } & CategoryAvailabilityData,
  ) => prisma.category.update({ where: { id }, data }),

  delete: (id: string) =>
    prisma.category.delete({ where: { id } }),
};
