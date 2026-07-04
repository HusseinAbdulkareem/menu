import type { Request, Response } from "express";
import type { RestaurantStatus } from "@prisma/client";
import { ApiResponse } from "../../utils/ApiResponse";
import { asyncHandler } from "../../utils/asyncHandler";
import { adminService } from "./admin.service";
import type { AdminCreateRestaurantInput, AdminUpdateRestaurantInput } from "./admin.schemas";

export const adminController = {
  listRestaurants: asyncHandler(async (req: Request, res: Response) => {
    const { search, page, limit, status } = req.query as {
      search?: string;
      page?: string;
      limit?: string;
      status?: RestaurantStatus;
    };

    const result = await adminService.listRestaurants({ search, page, limit, status });
    res.json(ApiResponse.ok(result));
  }),

  getRestaurant: asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    const restaurant = await adminService.getRestaurantDetail(id);
    res.json(ApiResponse.ok(restaurant));
  }),

  createRestaurant: asyncHandler(async (req: Request, res: Response) => {
    const result = await adminService.createRestaurant(req.body as AdminCreateRestaurantInput);
    res.status(201).json(ApiResponse.created(result, "Restaurant created"));
  }),

  updateRestaurant: asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    const restaurant = await adminService.updateRestaurant(id, req.body as AdminUpdateRestaurantInput);
    res.json(ApiResponse.ok(restaurant, "Restaurant updated"));
  }),

  disableRestaurant: asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    const result = await adminService.disableRestaurant(id);
    res.json(ApiResponse.ok(result, "Restaurant disabled"));
  }),

  loginAs: asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    const result = await adminService.loginAs(id);
    res.json(ApiResponse.ok(result, "Login-as token issued"));
  }),

  listUsers: asyncHandler(async (_req: Request, res: Response) => {
    const users = await adminService.listUsers();
    res.json(ApiResponse.ok(users));
  }),
};
