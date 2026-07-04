import bcrypt from "bcrypt";
import { SALT_ROUNDS } from "../../constants";
import { ApiError } from "../../utils/ApiError";
import { signToken } from "../../utils/jwt";
import { buildUniqueSlug } from "../../utils/slug";
import { authRepository } from "./auth.repository";
import type { LoginInput, RegisterInput } from "./auth.schemas";

export const authService = {
  register: async (data: RegisterInput) => {
    const existing = await authRepository.findUserByEmail(data.email);
    if (existing) throw ApiError.conflict("Email is already in use");

    const hashedPassword = await bcrypt.hash(data.password, SALT_ROUNDS);
    const restaurantSlug = await buildUniqueSlug(
      data.restaurantName,
      (slug) => authRepository.isSlugTaken(slug),
    );
    const template = await authRepository.findDefaultTemplate();

    const { user, restaurant } = await authRepository.createUserWithRestaurant({
      fullName: data.fullName,
      email: data.email,
      hashedPassword,
      restaurantName: data.restaurantName,
      restaurantSlug,
      templateId: template?.id,
    });

    const token = signToken({ userId: user.id, email: user.email, role: user.role });
    const { password: _pw, ...safeUser } = user;

    return { user: safeUser, restaurant, token };
  },

  login: async (data: LoginInput) => {
    const user = await authRepository.findUserByEmail(data.email);
    const valid = user ? await bcrypt.compare(data.password, user.password) : false;

    if (!user || !valid) throw ApiError.unauthorized("Invalid email or password");
    if (user.status === "suspended") throw ApiError.forbidden("Your account has been suspended");

    const restaurant = await authRepository.findRestaurantByUserId(user.id);
    const token = signToken({ userId: user.id, email: user.email, role: user.role });
    const { password: _pw, ...safeUser } = user;

    return { user: safeUser, restaurant, token };
  },

  me: async (userId: string) => {
    const result = await authRepository.findUserWithRestaurant(userId);
    if (!result) throw ApiError.notFound("User not found");

    const { password: _pw, restaurant, ...safeUser } = result;
    return { user: safeUser, restaurant };
  },
};
