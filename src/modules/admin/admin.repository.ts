import type { Prisma, RestaurantStatus } from "@prisma/client";
import { prisma } from "../../database";

const ownerSelect = {
  id: true,
  fullName: true,
  email: true,
  role: true,
  createdAt: true,
} satisfies Prisma.UserSelect;

const restaurantWithOwnerInclude = {
  user: { select: ownerSelect },
} satisfies Prisma.RestaurantInclude;

export type RestaurantWithOwner = Prisma.RestaurantGetPayload<{
  include: typeof restaurantWithOwnerInclude;
}>;

type RestaurantFilters = {
  search?: string;
  status?: RestaurantStatus;
};

type CreateRestaurantWithOwnerData = {
  ownerFullName: string;
  ownerEmail: string;
  hashedPassword: string;
  nameAr: string;
  nameEn: string;
  slug: string;
  templateId?: string;
};

function buildRestaurantWhere(filters: RestaurantFilters): Prisma.RestaurantWhereInput {
  return {
    ...(filters.status ? { status: filters.status } : {}),
    ...(filters.search
      ? {
          OR: [
            { nameAr: { contains: filters.search, mode: "insensitive" } },
            { nameEn: { contains: filters.search, mode: "insensitive" } },
            { slug: { contains: filters.search, mode: "insensitive" } },
            { user: { email: { contains: filters.search, mode: "insensitive" } } },
            { user: { fullName: { contains: filters.search, mode: "insensitive" } } },
          ],
        }
      : {}),
  };
}

export const adminRepository = {
  countRestaurants: (filters: RestaurantFilters) =>
    prisma.restaurant.count({ where: buildRestaurantWhere(filters) }),

  findRestaurants: (filters: RestaurantFilters & { skip: number; take: number }) =>
    prisma.restaurant.findMany({
      where: buildRestaurantWhere(filters),
      orderBy: { createdAt: "desc" },
      skip: filters.skip,
      take: filters.take,
      include: restaurantWithOwnerInclude,
    }),

  findRestaurantById: (id: string) =>
    prisma.restaurant.findUnique({ where: { id }, include: restaurantWithOwnerInclude }),

  countsForRestaurant: (restaurantId: string) =>
    Promise.all([
      prisma.product.count({ where: { restaurantId } }),
      prisma.category.count({ where: { restaurantId } }),
      prisma.table.count({ where: { restaurantId } }),
      prisma.menuVisit.count({ where: { restaurantId } }),
    ]),

  isEmailTaken: async (email: string, excludeUserId?: string): Promise<boolean> => {
    const row = await prisma.user.findFirst({
      where: { email, ...(excludeUserId ? { id: { not: excludeUserId } } : {}) },
      select: { id: true },
    });
    return row !== null;
  },

  isSlugTaken: async (slug: string): Promise<boolean> => {
    const count = await prisma.restaurant.count({ where: { slug } });
    return count > 0;
  },

  findDefaultTemplate: () => prisma.template.findFirst({ orderBy: { name: "asc" } }),

  createRestaurantWithOwner: (data: CreateRestaurantWithOwnerData) =>
    prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          fullName: data.ownerFullName,
          email: data.ownerEmail,
          password: data.hashedPassword,
          role: "admin",
        },
        select: ownerSelect,
      });

      const restaurant = await tx.restaurant.create({
        data: {
          userId: user.id,
          nameAr: data.nameAr,
          nameEn: data.nameEn,
          slug: data.slug,
          selectedTemplateId: data.templateId ?? null,
        },
      });

      return { user, restaurant };
    }),

  updateRestaurant: (id: string, data: Prisma.RestaurantUpdateInput) =>
    prisma.restaurant.update({ where: { id }, data, include: restaurantWithOwnerInclude }),

  updateOwner: (userId: string, data: Prisma.UserUpdateInput) =>
    prisma.user.update({ where: { id: userId }, data, select: ownerSelect }),

  updateStatus: (id: string, status: RestaurantStatus) =>
    prisma.restaurant.update({ where: { id }, data: { status } }),

  findAllUsers: () =>
    prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        ...ownerSelect,
        updatedAt: true,
        restaurant: {
          select: { id: true, nameAr: true, nameEn: true, slug: true, status: true },
        },
      },
    }),
};
