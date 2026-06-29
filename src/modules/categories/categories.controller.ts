import type { Request, Response } from "express";
import { ApiResponse } from "../../utils/ApiResponse";
import { asyncHandler } from "../../utils/asyncHandler";
import { categoriesService } from "./categories.service";
import type { CreateCategoryInput, UpdateCategoryInput } from "./categories.schemas";

export const categoriesController = {
  getAll: asyncHandler(async (req: Request, res: Response) => {
    const categories = await categoriesService.getAll(req.user!.userId);
    res.json(ApiResponse.ok(categories));
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    const category = await categoriesService.create(
      req.user!.userId,
      req.body as CreateCategoryInput,
    );
    res.status(201).json(new ApiResponse(201, category, "Category created"));
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    const category = await categoriesService.update(
      req.user!.userId,
      id,
      req.body as UpdateCategoryInput,
    );
    res.json(ApiResponse.ok(category, "Category updated"));
  }),

  delete: asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    await categoriesService.delete(req.user!.userId, id);
    res.json(ApiResponse.ok(null, "Category deleted"));
  }),
};
