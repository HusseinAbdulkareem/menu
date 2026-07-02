import type { Request, Response } from "express";
import { ApiResponse } from "../../utils/ApiResponse";
import { asyncHandler } from "../../utils/asyncHandler";
import { analyticsService } from "./analytics.service";

export const analyticsController = {
  getMenuVisits: asyncHandler(async (req: Request, res: Response) => {
    const { days } = req.query as { days?: string };
    const analytics = await analyticsService.getMenuVisitAnalytics(
      req.user!.userId,
      days !== undefined ? parseInt(days, 10) : undefined,
    );
    res.json(ApiResponse.ok(analytics));
  }),
};
