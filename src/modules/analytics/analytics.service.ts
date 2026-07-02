import { ApiError } from "../../utils/ApiError";
import { toDateKey } from "../../utils/dateKey";
import { detectDeviceType } from "../../utils/deviceType";
import { hashIp } from "../../utils/ipHash";
import { restaurantsRepository } from "../restaurants/restaurants.repository";
import { analyticsRepository } from "./analytics.repository";

const DEFAULT_DAYS = 30;
const MAX_DAYS = 90;

type RecordVisitInput = {
  userAgent?: string | null;
  referrer?: string | null;
  ip?: string | null;
};

function startOfUTCDay(date: Date): Date {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
}

function startOfUTCWeek(date: Date): Date {
  const start = startOfUTCDay(date);
  const day = start.getUTCDay(); // 0 = Sunday
  const diffToMonday = day === 0 ? 6 : day - 1;
  start.setUTCDate(start.getUTCDate() - diffToMonday);
  return start;
}

function startOfUTCMonth(date: Date): Date {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1));
}

function buildDailySeries(
  rows: { dateKey: string; _count: number }[],
  days: number,
  now: Date,
): { date: string; views: number }[] {
  const countByDate = new Map(rows.map((r) => [r.dateKey, r._count]));
  const series: { date: string; views: number }[] = [];

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - i));
    const dateKey = toDateKey(d);
    series.push({ date: dateKey, views: countByDate.get(dateKey) ?? 0 });
  }

  return series;
}

async function resolveRestaurant(userId: string) {
  const restaurant = await restaurantsRepository.findByUserId(userId);
  if (!restaurant) throw ApiError.notFound("Restaurant not found");
  return restaurant;
}

export const analyticsService = {
  recordVisit: async (restaurantSlug: string, input: RecordVisitInput) => {
    const restaurant = await restaurantsRepository.findBySlug(restaurantSlug);
    if (!restaurant) throw ApiError.notFound("Restaurant not found");

    const now = new Date();

    await analyticsRepository.createVisit({
      restaurantId: restaurant.id,
      restaurantSlug: restaurant.slug,
      visitedAt: now,
      dateKey: toDateKey(now),
      deviceType: detectDeviceType(input.userAgent),
      userAgent: input.userAgent ?? null,
      ipHash: hashIp(input.ip),
      referrer: input.referrer ?? null,
    });

    return { success: true };
  },

  getMenuVisitAnalytics: async (userId: string, daysParam?: number) => {
    const restaurant = await resolveRestaurant(userId);
    const days = Math.min(Math.max(daysParam ?? DEFAULT_DAYS, 1), MAX_DAYS);

    const now = new Date();
    const rangeStart = new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - (days - 1)),
    );

    const [total, today, thisWeek, thisMonth, dailyRows, deviceRows] = await Promise.all([
      analyticsRepository.countTotal(restaurant.id),
      analyticsRepository.countSince(restaurant.id, startOfUTCDay(now)),
      analyticsRepository.countSince(restaurant.id, startOfUTCWeek(now)),
      analyticsRepository.countSince(restaurant.id, startOfUTCMonth(now)),
      analyticsRepository.dailyBreakdown(restaurant.id, toDateKey(rangeStart)),
      analyticsRepository.deviceBreakdown(restaurant.id, toDateKey(rangeStart)),
    ]);

    return {
      summary: { total, today, thisWeek, thisMonth },
      daily: buildDailySeries(dailyRows, days, now),
      devices: deviceRows.map((r) => ({ deviceType: r.deviceType, views: r._count })),
    };
  },
};
