import { ApiError } from "../../utils/ApiError";
import { publicRepository } from "./public.repository";

export const publicService = {
  getMenu: async (restaurantSlug: string) => {
    const data = await publicRepository.findMenuBySlug(restaurantSlug);

    if (!data) {
      throw ApiError.notFound("Restaurant not found");
    }

    const { categories: rawCategories, ...restaurant } = data;

    // Strip categories that have no available products
    const categories = rawCategories.filter((c) => c.products.length > 0);

    return { restaurant, categories };
  },
};
