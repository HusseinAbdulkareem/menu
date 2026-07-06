import type { Prisma } from "@prisma/client";
import { prisma } from "../../database";

export const restaurantsRepository = {
  findByUserId: (userId: string) =>
    prisma.restaurant.findUnique({ where: { userId } }),

  findBySlug: (slug: string) =>
    prisma.restaurant.findUnique({ where: { slug }, select: { id: true, slug: true } }),

  isSlugTaken: async (slug: string, excludeRestaurantId?: string): Promise<boolean> => {
    const row = await prisma.restaurant.findFirst({
      where: {
        slug,
        id: excludeRestaurantId ? { not: excludeRestaurantId } : undefined,
      },
      select: { id: true },
    });
    return row !== null;
  },

  updateByUserId: (userId: string, data: Prisma.RestaurantUpdateInput) =>
    prisma.restaurant.update({ where: { userId }, data }),

  updateThemeByUserId: (userId: string, menuTheme: string) =>
    prisma.restaurant.update({ where: { userId }, data: { menuTheme } }),
};
