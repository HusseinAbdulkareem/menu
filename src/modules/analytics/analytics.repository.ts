import type { DeviceType } from "@prisma/client";
import { prisma } from "../../database";

type CreateVisitData = {
  restaurantId: string;
  restaurantSlug: string;
  visitedAt: Date;
  dateKey: string;
  deviceType: DeviceType;
  userAgent?: string | null;
  ipHash?: string | null;
  referrer?: string | null;
};

export const analyticsRepository = {
  createVisit: (data: CreateVisitData) => prisma.menuVisit.create({ data }),

  countTotal: (restaurantId: string) =>
    prisma.menuVisit.count({ where: { restaurantId } }),

  countSince: (restaurantId: string, since: Date) =>
    prisma.menuVisit.count({
      where: { restaurantId, visitedAt: { gte: since } },
    }),

  dailyBreakdown: (restaurantId: string, fromDateKey: string) =>
    prisma.menuVisit.groupBy({
      by: ["dateKey"],
      where: { restaurantId, dateKey: { gte: fromDateKey } },
      _count: true,
    }),

  deviceBreakdown: (restaurantId: string, fromDateKey: string) =>
    prisma.menuVisit.groupBy({
      by: ["deviceType"],
      where: { restaurantId, dateKey: { gte: fromDateKey } },
      _count: true,
    }),
};
