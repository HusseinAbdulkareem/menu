import type { Request, Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler";
import { ApiResponse } from "../../utils/ApiResponse";
import { authService } from "./auth.service";
import type { LoginInput, RegisterInput } from "./auth.schemas";

export const authController = {
  register: asyncHandler(async (req: Request, res: Response) => {
    const result = await authService.register(req.body as RegisterInput);
    res.status(201).json(new ApiResponse(201, result, "Registration successful"));
  }),

  login: asyncHandler(async (req: Request, res: Response) => {
    const result = await authService.login(req.body as LoginInput);
    res.json(new ApiResponse(200, result, "Login successful"));
  }),

  me: asyncHandler(async (req: Request, res: Response) => {
    const result = await authService.me(req.user!.userId);
    res.json(new ApiResponse(200, result, "Profile retrieved"));
  }),
};
