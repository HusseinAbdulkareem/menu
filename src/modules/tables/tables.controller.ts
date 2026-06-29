import type { Request, Response } from "express";
import { ApiResponse } from "../../utils/ApiResponse";
import { asyncHandler } from "../../utils/asyncHandler";
import { tablesService } from "./tables.service";
import type { CreateTableInput, UpdateTableInput } from "./tables.schemas";

export const tablesController = {
  getAll: asyncHandler(async (req: Request, res: Response) => {
    const tables = await tablesService.getAll(req.user!.userId);
    res.json(ApiResponse.ok(tables));
  }),

  getOne: asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    const table = await tablesService.getOne(req.user!.userId, id);
    res.json(ApiResponse.ok(table));
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    const table = await tablesService.create(
      req.user!.userId,
      req.body as CreateTableInput,
    );
    res.status(201).json(new ApiResponse(201, table, "Table created"));
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    const table = await tablesService.update(
      req.user!.userId,
      id,
      req.body as UpdateTableInput,
    );
    res.json(ApiResponse.ok(table, "Table updated"));
  }),

  delete: asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    await tablesService.delete(req.user!.userId, id);
    res.json(ApiResponse.ok(null, "Table deleted"));
  }),

  recordScan: asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    const result = await tablesService.recordScan(id);
    res.json(ApiResponse.ok(result, "Scan recorded"));
  }),
};
