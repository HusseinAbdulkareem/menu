import crypto from "crypto";
import bcrypt from "bcrypt";
import { Prisma, type UserStatus } from "@prisma/client";
import { SALT_ROUNDS } from "../../constants";
import { ApiError } from "../../utils/ApiError";
import { signToken } from "../../utils/jwt";
import { buildUniqueSlug } from "../../utils/slug";
import { adminRepository, type AdminUserRow, type RestaurantWithOwner } from "./admin.repository";
import type {
  AdminCreateRestaurantInput,
  AdminCreateUserInput,
  AdminListRestaurantsQuery,
  AdminListUsersQuery,
  AdminUpdateRestaurantInput,
  AdminUpdateUserInput,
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

async function requireUser(id: string): Promise<AdminUserRow> {
  const user = await adminRepository.findUserById(id);
  if (!user) throw ApiError.notFound("User not found");
  return user;
}

/**
 * Guards the platform from ending up with zero active super_admins. Only
 * relevant when the target is currently an active super_admin themselves —
 * suspending a restaurant admin, or a super_admin who is already suspended,
 * never reduces the active-super_admin count.
 */
async function assertNotLastActiveSuperAdmin(user: AdminUserRow): Promise<void> {
  if (user.role !== "super_admin" || user.status !== "active") return;

  const activeSuperAdmins = await adminRepository.countActiveSuperAdmins();
  if (activeSuperAdmins <= 1) {
    throw ApiError.conflict("Cannot suspend the last remaining Super Admin");
  }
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

  listUsers: async (query: AdminListUsersQuery) => {
    const page = Math.max(query.page ? parseInt(query.page, 10) : DEFAULT_PAGE, 1);
    const limit = Math.min(Math.max(query.limit ? parseInt(query.limit, 10) : DEFAULT_LIMIT, 1), MAX_LIMIT);
    const skip = (page - 1) * limit;

    const filters = { search: query.search, role: query.role, status: query.status };

    const [total, users] = await Promise.all([
      adminRepository.countUsers(filters),
      adminRepository.findUsers({ ...filters, skip, take: limit }),
    ]);

    return {
      users,
      pagination: { page, limit, total, totalPages: Math.max(Math.ceil(total / limit), 1) },
    };
  },

  createUser: async (data: AdminCreateUserInput) => {
    const emailTaken = await adminRepository.isEmailTaken(data.email);
    if (emailTaken) throw ApiError.conflict("Email is already in use");

    if (data.role === "admin") {
      const restaurant = await adminRepository.findRestaurantById(data.restaurantId!);
      if (!restaurant) throw ApiError.notFound("Restaurant not found");
    }

    const temporaryPassword = generateTempPassword();
    const hashedPassword = await bcrypt.hash(temporaryPassword, SALT_ROUNDS);

    const user = await adminRepository.createUser({
      fullName: data.fullName,
      email: data.email,
      hashedPassword,
      role: data.role,
      restaurantId: data.role === "admin" ? data.restaurantId : undefined,
    });

    return { user, credentials: { email: user.email, temporaryPassword } };
  },

  // `requestingUserId` lets us block a super_admin from suspending their own
  // account — otherwise a single bad click could lock everyone out.
  updateUser: async (id: string, data: AdminUpdateUserInput, requestingUserId: string) => {
    const current = await requireUser(id);

    if (id === requestingUserId && data.role !== undefined) {
      throw ApiError.badRequest("You cannot edit your own role");
    }

    if (data.status === "suspended" && id === requestingUserId) {
      throw ApiError.badRequest("You cannot suspend your own account");
    }

    if (data.status === "suspended") {
      await assertNotLastActiveSuperAdmin(current);
    }

    if (data.email && data.email !== current.email) {
      const emailTaken = await adminRepository.isEmailTaken(data.email, id);
      if (emailTaken) throw ApiError.conflict("Email is already in use");
    }

    const targetRole = data.role ?? current.role;

    if (targetRole === "super_admin") {
      if (current.restaurant) {
        throw ApiError.conflict(
          "Cannot change role to Super Admin while this user owns a restaurant. Reassign the restaurant to another admin first.",
        );
      }
    } else {
      const targetRestaurantId = data.restaurantId ?? current.restaurant?.id;
      if (!targetRestaurantId) {
        throw ApiError.badRequest("Restaurant is required for Restaurant Admin");
      }

      if (data.restaurantId && current.restaurant && data.restaurantId !== current.restaurant.id) {
        throw ApiError.conflict(
          "This user already owns another restaurant. Reassign that restaurant to a different admin first.",
        );
      }

      if (data.restaurantId && data.restaurantId !== current.restaurant?.id) {
        const restaurant = await adminRepository.findRestaurantById(data.restaurantId);
        if (!restaurant) throw ApiError.notFound("Restaurant not found");
        await adminRepository.transferRestaurantOwnership(data.restaurantId, id);
      }
    }

    const { restaurantId: _restaurantId, ...userFields } = data;
    const updateData: Prisma.UserUpdateInput = { ...userFields };

    return Object.keys(updateData).length > 0
      ? await adminRepository.updateUser(id, updateData)
      : await requireUser(id);
  },

  updateUserStatus: async (id: string, status: UserStatus, requestingUserId: string) => {
    if (id === requestingUserId && status === "suspended") {
      throw ApiError.badRequest("You cannot suspend your own account");
    }

    const current = await requireUser(id);

    if (status === "suspended") {
      await assertNotLastActiveSuperAdmin(current);
    }

    const updated = await adminRepository.updateUser(id, { status });
    return { id: updated.id, status: updated.status };
  },

  // Soft delete only — the project has no deletedAt pattern, so "deleting" a
  // user just suspends them. Reuses updateUserStatus so the self- and
  // last-super_admin guards apply identically here.
  deleteUser: async (id: string, requestingUserId: string) => {
    return adminService.updateUserStatus(id, "suspended", requestingUserId);
  },

  resetUserPassword: async (id: string) => {
    const user = await requireUser(id);
    const temporaryPassword = generateTempPassword();
    const hashedPassword = await bcrypt.hash(temporaryPassword, SALT_ROUNDS);
    await adminRepository.updateUser(id, { password: hashedPassword });
    return { email: user.email, temporaryPassword };
  },
};
