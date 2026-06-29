import type { ErrorRequestHandler } from "express";
import multer from "multer";
import { ApiError } from "../utils/ApiError";
import { logger } from "../utils/logger";

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof ApiError) {
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
      ...(err.errors.length ? { errors: err.errors } : {}),
    });
    return;
  }

  if (err instanceof multer.MulterError) {
    const message =
      err.code === "LIMIT_FILE_SIZE"
        ? "File size exceeds the 5MB limit"
        : err.message;
    res.status(400).json({ success: false, message });
    return;
  }

  logger.error(err);

  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
};
