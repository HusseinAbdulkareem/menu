import type { Request, Response } from "express";
import { ApiResponse } from "../../utils/ApiResponse";
import { asyncHandler } from "../../utils/asyncHandler";
import { analyticsService } from "../analytics/analytics.service";
import { publicService } from "./public.service";
import type { TrackMenuVisitBody } from "./public.schemas";

export const publicController = {
  getMenu: asyncHandler(async (req: Request, res: Response) => {
    const { restaurantSlug } = req.params as { restaurantSlug: string };
    const menu = await publicService.getMenu(restaurantSlug);
    res.json(ApiResponse.ok(menu));
  }),

  trackVisit: asyncHandler(async (req: Request, res: Response) => {
    const { restaurantSlug } = req.params as { restaurantSlug: string };
    const { referrer } = (req.body ?? {}) as NonNullable<TrackMenuVisitBody>;

    const result = await analyticsService.recordVisit(restaurantSlug, {
      userAgent: req.headers["user-agent"] ?? null,
      referrer: referrer ?? req.headers.referer ?? null,
      ip: req.ip ?? null,
    });

    res.json(ApiResponse.ok(result, "Visit recorded"));
  }),
};
