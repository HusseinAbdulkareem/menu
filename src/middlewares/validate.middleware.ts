import type { NextFunction, Request, Response } from "express";
import { z } from "zod";
import { ApiError } from "../utils/ApiError";

export function validate(schema: z.ZodType) {
  return async (req: Request, _res: Response, next: NextFunction) => {
    const result = await schema.safeParseAsync({
      body: req.body,
      query: req.query,
      params: req.params,
    });

    if (!result.success) {
      return next(ApiError.badRequest("Validation failed", result.error.issues));
    }

    next();
  };
}
