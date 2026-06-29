import type { Request, Response } from "express";
import { ApiResponse } from "../../utils/ApiResponse";
import { asyncHandler } from "../../utils/asyncHandler";
import { publicService } from "./public.service";

export const publicController = {
  getMenu: asyncHandler(async (req: Request, res: Response) => {
    const { restaurantSlug } = req.params as { restaurantSlug: string };
    const menu = await publicService.getMenu(restaurantSlug);
    res.json(ApiResponse.ok(menu));
  }),
};
