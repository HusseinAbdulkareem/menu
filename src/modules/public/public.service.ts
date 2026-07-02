import type { AvailabilityMode } from "@prisma/client";
import { ApiError } from "../../utils/ApiError";
import { getRestaurantStatus, parseClosedDays } from "../../utils/restaurantStatus";
import { isNowWithinTimeWindow } from "../../utils/timeWindow";
import { publicRepository } from "./public.repository";

type CategoryAvailability = {
  availabilityMode: AvailabilityMode;
  availableFrom: string | null;
  availableTo: string | null;
};

/**
 * "always" categories are always active. "scheduled" categories are active only
 * while the current server time falls within [availableFrom, availableTo). A
 * scheduled category missing one of its times (shouldn't happen given the
 * write-side validation, but data can predate it) falls back to active rather
 * than being treated as inactive.
 */
function computeIsCurrentlyActive(category: CategoryAvailability): boolean {
  if (category.availabilityMode === "always") return true;
  if (!category.availableFrom || !category.availableTo) return true;
  return isNowWithinTimeWindow(category.availableFrom, category.availableTo);
}

/**
 * Ranks for the 3-tier ordering: active scheduled categories first, then
 * always-available categories, then inactive scheduled categories. Array#sort
 * is stable, so sortOrder (already applied by the query) is preserved within
 * each tier.
 */
function groupRank(category: CategoryAvailability & { isCurrentlyActive: boolean }): number {
  if (category.availabilityMode === "scheduled" && category.isCurrentlyActive) return 0;
  if (category.availabilityMode === "always") return 1;
  return 2;
}

export const publicService = {
  getMenu: async (restaurantSlug: string) => {
    const data = await publicRepository.findMenuBySlug(restaurantSlug);

    if (!data) {
      throw ApiError.notFound("Restaurant not found");
    }

    const { categories: rawCategories, ...restaurantData } = data;

    // Every category with at least one available product is returned — none
    // are hidden by schedule. Currently-active categories are just surfaced
    // first so customers see relevant sections (e.g. Breakfast) up top.
    const categories = rawCategories
      .filter((c) => c.products.length > 0)
      .map((c) => ({ ...c, isCurrentlyActive: computeIsCurrentlyActive(c) }))
      .sort((a, b) => groupRank(a) - groupRank(b));

    // Additive fields: raw openingTime/closingTime/closedDays/timezone stay
    // on the restaurant object, alongside the live status computed from them.
    const restaurant = {
      ...restaurantData,
      ...getRestaurantStatus({
        openingTime: restaurantData.openingTime,
        closingTime: restaurantData.closingTime,
        closedDays: parseClosedDays(restaurantData.closedDays),
      }),
    };

    return { restaurant, categories };
  },
};
