import type { Request, Response } from "express";
import { ApiResponse } from "../../utils/ApiResponse";
import { asyncHandler } from "../../utils/asyncHandler";
import { productsService } from "./products.service";
import type { CreateProductInput, UpdateProductInput } from "./products.schemas";

export const productsController = {
  getAll: asyncHandler(async (req: Request, res: Response) => {
    const { search, categoryId, featured, available } = req.query as {
      search?: string;
      categoryId?: string;
      featured?: string;
      available?: string;
    };

    const products = await productsService.getAll(req.user!.userId, {
      search,
      categoryId,
      featured: featured !== undefined ? featured === "true" : undefined,
      available: available !== undefined ? available === "true" : undefined,
    });

    res.json(ApiResponse.ok(products));
  }),

  getOne: asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    const product = await productsService.getOne(req.user!.userId, id);
    res.json(ApiResponse.ok(product));
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    const product = await productsService.create(
      req.user!.userId,
      req.body as CreateProductInput,
    );
    res.status(201).json(new ApiResponse(201, product, "Product created"));
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    const product = await productsService.update(
      req.user!.userId,
      id,
      req.body as UpdateProductInput,
    );
    res.json(ApiResponse.ok(product, "Product updated"));
  }),

  delete: asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    await productsService.delete(req.user!.userId, id);
    res.json(ApiResponse.ok(null, "Product deleted"));
  }),
};
