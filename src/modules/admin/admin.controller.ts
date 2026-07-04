import type { Request, Response } from "express";
import type { RestaurantStatus, UserRole, UserStatus } from "@prisma/client";
import { ApiResponse } from "../../utils/ApiResponse";
import { asyncHandler } from "../../utils/asyncHandler";
import { adminService } from "./admin.service";
import type {
  AdminCreateRestaurantInput,
  AdminCreateUserInput,
  AdminUpdateRestaurantInput,
  AdminUpdateUserInput,
  AdminUserStatusInput,
} from "./admin.schemas";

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

  listUsers: asyncHandler(async (req: Request, res: Response) => {
    const { search, page, limit, role, status } = req.query as {
      search?: string;
      page?: string;
      limit?: string;
      role?: UserRole;
      status?: UserStatus;
    };

    const result = await adminService.listUsers({ search, page, limit, role, status });
    res.json(ApiResponse.ok(result));
  }),

  createUser: asyncHandler(async (req: Request, res: Response) => {
    const result = await adminService.createUser(req.body as AdminCreateUserInput);
    res.status(201).json(ApiResponse.created(result, "User created"));
  }),

  updateUser: asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    const user = await adminService.updateUser(
      id,
      req.body as AdminUpdateUserInput,
      req.user!.userId,
    );
    res.json(ApiResponse.ok(user, "User updated"));
  }),

  updateUserStatus: asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    const { status } = req.body as AdminUserStatusInput;
    const result = await adminService.updateUserStatus(id, status, req.user!.userId);
    res.json(ApiResponse.ok(result, status === "suspended" ? "User suspended" : "User activated"));
  }),

  resetUserPassword: asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    const result = await adminService.resetUserPassword(id);
    res.json(ApiResponse.ok(result, "Password reset"));
  }),

  deleteUser: asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    const result = await adminService.deleteUser(id, req.user!.userId);
    res.json(ApiResponse.ok(result, "User deleted"));
  }),
};
