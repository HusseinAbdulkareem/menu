import type { Prisma, RestaurantStatus, UserRole, UserStatus } from "@prisma/client";
import { prisma } from "../../database";

const ownerSelect = {
  id: true,
  fullName: true,
  email: true,
  role: true,
  status: true,
  createdAt: true,
} satisfies Prisma.UserSelect;

const restaurantWithOwnerInclude = {
  user: { select: ownerSelect },
} satisfies Prisma.RestaurantInclude;

export type RestaurantWithOwner = Prisma.RestaurantGetPayload<{
  include: typeof restaurantWithOwnerInclude;
}>;

const userWithRestaurantSelect = {
  ...ownerSelect,
  updatedAt: true,
  restaurant: {
    select: { id: true, nameAr: true, nameEn: true, slug: true, status: true },
  },
} satisfies Prisma.UserSelect;

export type AdminUserRow = Prisma.UserGetPayload<{ select: typeof userWithRestaurantSelect }>;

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

type CreateUserData = {
  fullName: string;
  email: string;
  hashedPassword: string;
  role: UserRole;
  restaurantId?: string;
};

type UserFilters = {
  search?: string;
  role?: UserRole;
  status?: UserStatus;
};

function buildUserWhere(filters: UserFilters): Prisma.UserWhereInput {
  return {
    ...(filters.role ? { role: filters.role } : {}),
    ...(filters.status ? { status: filters.status } : {}),
    ...(filters.search
      ? {
          OR: [
            { fullName: { contains: filters.search, mode: "insensitive" } },
            { email: { contains: filters.search, mode: "insensitive" } },
          ],
        }
      : {}),
  };
}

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

  countUsers: (filters: UserFilters) => prisma.user.count({ where: buildUserWhere(filters) }),

  findUsers: (filters: UserFilters & { skip: number; take: number }) =>
    prisma.user.findMany({
      where: buildUserWhere(filters),
      orderBy: { createdAt: "desc" },
      skip: filters.skip,
      take: filters.take,
      select: userWithRestaurantSelect,
    }),

  findUserById: (id: string) =>
    prisma.user.findUnique({ where: { id }, select: userWithRestaurantSelect }),

  // Used to block suspending/deleting the last active super_admin — if this
  // is ever 1 (or 0), no active super_admin may be suspended.
  countActiveSuperAdmins: () =>
    prisma.user.count({ where: { role: "super_admin", status: "active" } }),

  createUser: (data: CreateUserData) =>
    prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          fullName: data.fullName,
          email: data.email,
          password: data.hashedPassword,
          role: data.role,
        },
        select: { id: true },
      });

      if (data.restaurantId) {
        await tx.restaurant.update({
          where: { id: data.restaurantId },
          data: { userId: user.id },
        });
      }

      return tx.user.findUniqueOrThrow({
        where: { id: user.id },
        select: userWithRestaurantSelect,
      });
    }),

  updateUser: (id: string, data: Prisma.UserUpdateInput) =>
    prisma.user.update({ where: { id }, data, select: userWithRestaurantSelect }),

  transferRestaurantOwnership: (restaurantId: string, newUserId: string) =>
    prisma.restaurant.update({ where: { id: restaurantId }, data: { userId: newUserId } }),
};
