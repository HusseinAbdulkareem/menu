import crypto from "crypto";
import bcrypt from "bcrypt";
import { Prisma } from "@prisma/client";
import { SALT_ROUNDS } from "../../constants";
import { ApiError } from "../../utils/ApiError";
import { signToken } from "../../utils/jwt";
import { buildUniqueSlug } from "../../utils/slug";
import { adminRepository, type RestaurantWithOwner } from "./admin.repository";
import type {
  AdminCreateRestaurantInput,
  AdminListRestaurantsQuery,
  AdminUpdateRestaurantInput,
} from "./admin.schemas";

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 100;
const TEMP_PASSWORD_BYTES = 9;

function generateTempPassword(): string {
  return crypto.randomBytes(TEMP_PASSWORD_BYTES).toString("base64url");
}

function serializeRestaurant(restaurant: RestaurantWithOwner) {
  const { user, ...rest } = restaurant;
  return { ...rest, owner: user };
}

async function requireRestaurant(id: string): Promise<RestaurantWithOwner> {
  const restaurant = await adminRepository.findRestaurantById(id);
  if (!restaurant) throw ApiError.notFound("Restaurant not found");
  return restaurant;
}

export const adminService = {
  listRestaurants: async (query: AdminListRestaurantsQuery) => {
    const page = Math.max(query.page ? parseInt(query.page, 10) : DEFAULT_PAGE, 1);
    const limit = Math.min(Math.max(query.limit ? parseInt(query.limit, 10) : DEFAULT_LIMIT, 1), MAX_LIMIT);
    const skip = (page - 1) * limit;

    const filters = { search: query.search, status: query.status };

    const [total, restaurants] = await Promise.all([
      adminRepository.countRestaurants(filters),
      adminRepository.findRestaurants({ ...filters, skip, take: limit }),
    ]);

    return {
      restaurants: restaurants.map(serializeRestaurant),
      pagination: { page, limit, total, totalPages: Math.max(Math.ceil(total / limit), 1) },
    };
  },

  getRestaurantDetail: async (id: string) => {
    const restaurant = await requireRestaurant(id);
    const [productsCount, categoriesCount, tablesCount, menuVisitsCount] =
      await adminRepository.countsForRestaurant(id);

    return {
      ...serializeRestaurant(restaurant),
      counts: {
        products: productsCount,
        categories: categoriesCount,
        tables: tablesCount,
        menuVisits: menuVisitsCount,
      },
    };
  },

  createRestaurant: async (data: AdminCreateRestaurantInput) => {
    const emailTaken = await adminRepository.isEmailTaken(data.ownerEmail);
    if (emailTaken) throw ApiError.conflict("Owner email is already in use");

    const temporaryPassword = generateTempPassword();
    const hashedPassword = await bcrypt.hash(temporaryPassword, SALT_ROUNDS);
    const slug = await buildUniqueSlug(data.nameEn, (candidate) => adminRepository.isSlugTaken(candidate));
    const template = await adminRepository.findDefaultTemplate();

    const { user, restaurant } = await adminRepository.createRestaurantWithOwner({
      ownerFullName: data.ownerFullName,
      ownerEmail: data.ownerEmail,
      hashedPassword,
      nameAr: data.nameAr,
      nameEn: data.nameEn,
      slug,
      templateId: template?.id,
    });

    return {
      restaurant: { ...restaurant, owner: user },
      credentials: { email: user.email, temporaryPassword },
    };
  },

  updateRestaurant: async (id: string, data: AdminUpdateRestaurantInput) => {
    const restaurant = await requireRestaurant(id);

    if (data.owner?.email && data.owner.email !== restaurant.user.email) {
      const emailTaken = await adminRepository.isEmailTaken(data.owner.email, restaurant.userId);
      if (emailTaken) throw ApiError.conflict("Owner email is already in use");
    }

    if (data.owner && Object.keys(data.owner).length > 0) {
      await adminRepository.updateOwner(restaurant.userId, data.owner);
    }

    // Prisma's Json columns need the Prisma.JsonNull sentinel (not a plain
    // `null`) to write an explicit SQL NULL — mirrors restaurants.service.ts.
    const { closedDays, ...restFields } = data.restaurant ?? {};
    const restaurantData: Prisma.RestaurantUpdateInput = {
      ...restFields,
      ...(closedDays !== undefined ? { closedDays: closedDays === null ? Prisma.JsonNull : closedDays } : {}),
      ...(data.status ? { status: data.status } : {}),
    };

    const updated =
      Object.keys(restaurantData).length > 0
        ? await adminRepository.updateRestaurant(id, restaurantData)
        : await requireRestaurant(id);

    return serializeRestaurant(updated);
  },

  disableRestaurant: async (id: string) => {
    await requireRestaurant(id);
    const updated = await adminRepository.updateStatus(id, "suspended");
    return { id: updated.id, status: updated.status };
  },

  loginAs: async (id: string) => {
    const restaurant = await requireRestaurant(id);

    // Issues a fresh JWT for the restaurant's own owner/role — never reads,
    // changes, or needs the owner's password.
    const token = signToken({
      userId: restaurant.user.id,
      email: restaurant.user.email,
      role: restaurant.user.role,
    });

    return {
      token,
      restaurant: { id: restaurant.id, nameEn: restaurant.nameEn, nameAr: restaurant.nameAr, slug: restaurant.slug },
      owner: restaurant.user,
    };
  },

  listUsers: async () => {
    return adminRepository.findAllUsers();
  },
};
