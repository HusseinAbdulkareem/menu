import type { Request, Response } from "express";
import { ApiResponse } from "../../utils/ApiResponse";
import { asyncHandler } from "../../utils/asyncHandler";
import { optionGroupsService, optionValuesService } from "./productOptions.service";
import type {
  CreateOptionGroupInput,
  CreateOptionValueInput,
  UpdateOptionGroupInput,
  UpdateOptionValueInput,
} from "./productOptions.schemas";

export const optionGroupsController = {
  getAll: asyncHandler(async (req: Request, res: Response) => {
    const { productId } = req.params as { productId: string };
    const groups = await optionGroupsService.getAll(req.user!.userId, productId);
    res.json(ApiResponse.ok(groups));
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    const { productId } = req.params as { productId: string };
    const group = await optionGroupsService.create(
      req.user!.userId,
      productId,
      req.body as CreateOptionGroupInput,
    );
    res.status(201).json(new ApiResponse(201, group, "Option group created"));
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    const group = await optionGroupsService.update(
      req.user!.userId,
      id,
      req.body as UpdateOptionGroupInput,
    );
    res.json(ApiResponse.ok(group, "Option group updated"));
  }),

  delete: asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    await optionGroupsService.delete(req.user!.userId, id);
    res.json(ApiResponse.ok(null, "Option group deleted"));
  }),
};

export const optionValuesController = {
  getAll: asyncHandler(async (req: Request, res: Response) => {
    const { groupId } = req.params as { groupId: string };
    const values = await optionValuesService.getAll(req.user!.userId, groupId);
    res.json(ApiResponse.ok(values));
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    const { groupId } = req.params as { groupId: string };
    const value = await optionValuesService.create(
      req.user!.userId,
      groupId,
      req.body as CreateOptionValueInput,
    );
    res.status(201).json(new ApiResponse(201, value, "Option value created"));
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    const value = await optionValuesService.update(
      req.user!.userId,
      id,
      req.body as UpdateOptionValueInput,
    );
    res.json(ApiResponse.ok(value, "Option value updated"));
  }),

  delete: asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    await optionValuesService.delete(req.user!.userId, id);
    res.json(ApiResponse.ok(null, "Option value deleted"));
  }),
};
