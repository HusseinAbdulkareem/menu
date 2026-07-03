import type { Request, Response } from "express";
import type { TableRequestStatus } from "@prisma/client";
import { ApiResponse } from "../../utils/ApiResponse";
import { asyncHandler } from "../../utils/asyncHandler";
import { tableRequestsService } from "./tableRequests.service";
import type { CreateTableRequestInput, UpdateTableRequestInput } from "./tableRequests.schemas";

export const tableRequestsController = {
  createPublic: asyncHandler(async (req: Request, res: Response) => {
    const request = await tableRequestsService.createPublic(req.body as CreateTableRequestInput);
    res.status(201).json(ApiResponse.created(request, "Table request created"));
  }),

  getAll: asyncHandler(async (req: Request, res: Response) => {
    const { status, limit } = req.query as { status?: TableRequestStatus; limit?: string };

    const requests = await tableRequestsService.getAll(req.user!.userId, {
      status,
      limit: limit !== undefined ? parseInt(limit, 10) : undefined,
    });

    res.json(ApiResponse.ok(requests));
  }),

  updateStatus: asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params as { id: string };
    const { status } = req.body as UpdateTableRequestInput;

    const request = await tableRequestsService.updateStatus(req.user!.userId, id, status);
    res.json(ApiResponse.ok(request, "Table request updated"));
  }),
};
