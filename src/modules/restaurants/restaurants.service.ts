import { Prisma } from "@prisma/client";
import { ApiError } from "../../utils/ApiError";
import { buildUniqueSlug } from "../../utils/slug";
import { restaurantsRepository } from "./restaurants.repository";
import type { MenuTheme, UpdateRestaurantInput } from "./restaurants.schemas";

export const restaurantsService = {
  getMyRestaurant: async (userId: string) => {
    const restaurant = await restaurantsRepository.findByUserId(userId);
    if (!restaurant) throw ApiError.notFound("Restaurant not found");
    return restaurant;
  },

  updateMyRestaurant: async (userId: string, data: UpdateRestaurantInput) => {
    const restaurant = await restaurantsRepository.findByUserId(userId);
    if (!restaurant) throw ApiError.notFound("Restaurant not found");

    let slug: string | undefined;
    if (data.nameAr && data.nameAr !== restaurant.nameAr) {
      slug = await buildUniqueSlug(
        data.nameAr,
        (candidate) => restaurantsRepository.isSlugTaken(candidate, restaurant.id),
      );
    }

    // Prisma's Json columns need the Prisma.JsonNull sentinel (not a plain
    // `null`) to write an explicit SQL NULL, so closedDays is normalized here.
    const { closedDays, ...rest } = data;

    return restaurantsRepository.updateByUserId(userId, {
      ...rest,
      ...(slug !== undefined ? { slug } : {}),
      ...(closedDays !== undefined
        ? { closedDays: closedDays === null ? Prisma.JsonNull : closedDays }
        : {}),
    });
  },

  updateMyTheme: async (userId: string, menuTheme: MenuTheme) => {
    const restaurant = await restaurantsRepository.findByUserId(userId);
    if (!restaurant) throw ApiError.notFound("Restaurant not found");

    return restaurantsRepository.updateThemeByUserId(userId, menuTheme);
  },
};
