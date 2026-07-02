import type { AvailabilityMode } from "@prisma/client";
import { ApiError } from "../../utils/ApiError";
import { isNowWithinTimeWindow } from "../../utils/timeWindow";
import { publicRepository } from "./public.repository";

type CategoryAvailability = {
  availabilityMode: AvailabilityMode;
  availableFrom: string | null;
  availableTo: string | null;
};

/**
 * "always" categories are always shown. "scheduled" categories are shown only
 * while the current server time falls within [availableFrom, availableTo).
 * A scheduled category missing one of its times (shouldn't happen given the
 * write-side validation, but data can predate it) falls back to always-shown
 * rather than silently disappearing from the menu.
 */
function isCategoryCurrentlyAvailable(category: CategoryAvailability): boolean {
  if (category.availabilityMode === "always") return true;
  if (!category.availableFrom || !category.availableTo) return true;
  return isNowWithinTimeWindow(category.availableFrom, category.availableTo);
}

export const publicService = {
  getMenu: async (restaurantSlug: string) => {
    const data = await publicRepository.findMenuBySlug(restaurantSlug);

    if (!data) {
      throw ApiError.notFound("Restaurant not found");
    }

    const { categories: rawCategories, ...restaurant } = data;

    // Strip categories that have no available products or are outside their
    // scheduled time window, then drop the internal scheduling fields —
    // customers only need to see the resulting category/product list.
    const categories = rawCategories
      .filter((c) => c.products.length > 0)
      .filter(isCategoryCurrentlyAvailable)
      .map(({ availabilityMode: _availabilityMode, availableFrom: _availableFrom, availableTo: _availableTo, ...category }) => category);

    return { restaurant, categories };
  },
};
