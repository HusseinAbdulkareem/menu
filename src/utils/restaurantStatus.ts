import { isNowWithinTimeWindow } from "./timeWindow";

export const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

export type Weekday = (typeof WEEKDAYS)[number];

export type RestaurantStatusValue = "OPEN" | "CLOSED" | "CLOSED_TODAY";

export interface RestaurantHours {
  openingTime?: string | null;
  closingTime?: string | null;
  closedDays?: Weekday[] | null;
}

export interface RestaurantStatusResult {
  isOpen: boolean;
  status: RestaurantStatusValue;
  nextOpen: string | null;
  nextClose: string | null;
}

/**
 * Narrows an arbitrary JSON value (as stored in Restaurant.closedDays) down
 * to valid weekday names, dropping anything malformed instead of throwing.
 */
export function parseClosedDays(value: unknown): Weekday[] {
  if (!Array.isArray(value)) return [];
  return value.filter((day): day is Weekday => WEEKDAYS.includes(day as Weekday));
}

/**
 * Computes a restaurant's live open/closed status from its configured hours.
 *
 * Rules (checked in order):
 * - Today listed in closedDays always wins: CLOSED_TODAY, regardless of hours.
 * - No openingTime/closingTime configured means no hour restriction: OPEN.
 * - Otherwise delegates to isNowWithinTimeWindow, which already supports
 *   overnight ranges (e.g. 18:00 -> 02:00).
 *
 * `now` compares against server local time by default, matching
 * isNowWithinTimeWindow. Restaurant.timezone is stored but not yet applied —
 * once available, callers can shift `now` to the restaurant's timezone
 * before calling this function without any change here.
 */
export function getRestaurantStatus(
  hours: RestaurantHours,
  now: Date = new Date(),
): RestaurantStatusResult {
  const today = WEEKDAYS[now.getDay()];
  const closedDays = hours.closedDays ?? [];
  const closedEveryDay = closedDays.length >= WEEKDAYS.length;

  if (closedDays.includes(today)) {
    return {
      isOpen: false,
      status: "CLOSED_TODAY",
      nextOpen: closedEveryDay ? null : (hours.openingTime ?? null),
      nextClose: null,
    };
  }

  if (!hours.openingTime || !hours.closingTime) {
    return { isOpen: true, status: "OPEN", nextOpen: null, nextClose: null };
  }

  if (isNowWithinTimeWindow(hours.openingTime, hours.closingTime, now)) {
    return { isOpen: true, status: "OPEN", nextOpen: null, nextClose: hours.closingTime };
  }

  return { isOpen: false, status: "CLOSED", nextOpen: hours.openingTime, nextClose: null };
}
