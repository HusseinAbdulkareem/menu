import type { Request, Response } from "express";
import { ApiResponse } from "../../utils/ApiResponse";
import { asyncHandler } from "../../utils/asyncHandler";
import { extraGroupsService, extrasService } from "./productExtras.service";
import type {
  CreateExtraGroupInput,
  CreateExtraInput,
  UpdateExtraGroupInput,
  UpdateExtraInput,
} from "./productExtras.schemas";

export const extraGroupsController = {
  getAll: asyncHandler(async (req: Request, res: Response) => {
    const { productId } = req.params as { productId: string };
    const groups = await extraGroupsService.getAll(req.user!.userId, productId);
    res.json(ApiResponse.ok(groups));
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    const { productId } = req.params as { productId: string };
    const group = await extraGroupsService.create(
      req.user!.userId,
      productId,
      req.body as CreateExtraGroupInput,
    );
    res.status(201).json(new ApiResponse(201, group, "Extra group created"));
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    const group = await extraGroupsService.update(
      req.user!.userId,
      id,
      req.body as UpdateExtraGroupInput,
    );
    res.json(ApiResponse.ok(group, "Extra group updated"));
  }),

  delete: asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    await extraGroupsService.delete(req.user!.userId, id);
    res.json(ApiResponse.ok(null, "Extra group deleted"));
  }),
};

export const extrasController = {
  getAll: asyncHandler(async (req: Request, res: Response) => {
    const { groupId } = req.params as { groupId: string };
    const extras = await extrasService.getAll(req.user!.userId, groupId);
    res.json(ApiResponse.ok(extras));
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    const { groupId } = req.params as { groupId: string };
    const extra = await extrasService.create(
      req.user!.userId,
      groupId,
      req.body as CreateExtraInput,
    );
    res.status(201).json(new ApiResponse(201, extra, "Extra created"));
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    const extra = await extrasService.update(
      req.user!.userId,
      id,
      req.body as UpdateExtraInput,
    );
    res.json(ApiResponse.ok(extra, "Extra updated"));
  }),

  delete: asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    await extrasService.delete(req.user!.userId, id);
    res.json(ApiResponse.ok(null, "Extra deleted"));
  }),
};
