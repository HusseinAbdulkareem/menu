import type { Request, Response } from "express";
import { ApiError } from "../../utils/ApiError";
import { ApiResponse } from "../../utils/ApiResponse";
import { asyncHandler } from "../../utils/asyncHandler";

function buildUrl(req: Request, relativePath: string): string {
  return `${req.protocol}://${req.get("host")}/${relativePath}`;
}

export const uploadController = {
  uploadLogo: asyncHandler(async (req: Request, res: Response) => {
    if (!req.file) throw ApiError.badRequest("No file provided");
    const url = buildUrl(req, `uploads/logos/${req.file.filename}`);
    res.json(ApiResponse.ok({ url }, "Logo uploaded"));
  }),

  uploadCover: asyncHandler(async (req: Request, res: Response) => {
    if (!req.file) throw ApiError.badRequest("No file provided");
    const url = buildUrl(req, `uploads/covers/${req.file.filename}`);
    res.json(ApiResponse.ok({ url }, "Cover uploaded"));
  }),

  uploadProduct: asyncHandler(async (req: Request, res: Response) => {
    if (!req.file) throw ApiError.badRequest("No file provided");
    const url = buildUrl(req, `uploads/products/${req.file.filename}`);
    res.json(ApiResponse.ok({ url }, "Product image uploaded"));
  }),
};
