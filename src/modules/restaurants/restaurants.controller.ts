import type { Request, Response } from "express";
import { ApiResponse } from "../../utils/ApiResponse";
import { asyncHandler } from "../../utils/asyncHandler";
import { restaurantsService } from "./restaurants.service";
import type { UpdateRestaurantInput } from "./restaurants.schemas";

export const restaurantsController = {
  getMe: asyncHandler(async (req: Request, res: Response) => {
    const restaurant = await restaurantsService.getMyRestaurant(req.user!.userId);
    res.json(ApiResponse.ok(restaurant));
  }),

  updateMe: asyncHandler(async (req: Request, res: Response) => {
    const restaurant = await restaurantsService.updateMyRestaurant(
      req.user!.userId,
      req.body as UpdateRestaurantInput,
    );
    res.json(ApiResponse.ok(restaurant, "Restaurant updated"));
  }),
};
