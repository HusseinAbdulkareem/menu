import { z } from "zod";

export const createCategorySchema = z.object({
  body: z.object({
    nameAr: z.string().min(1, "Arabic name is required").max(100, "Arabic name cannot exceed 100 characters"),
    nameEn: z.string().min(1, "English name is required").max(100, "English name cannot exceed 100 characters"),
    sortOrder: z.number().int().min(0).optional(),
  }),
});

export const updateCategorySchema = z.object({
  params: z.object({
    id: z.string().uuid("Invalid category ID"),
  }),
  body: z.object({
    nameAr: z.string().min(1, "Arabic name cannot be empty").max(100).optional(),
    nameEn: z.string().min(1, "English name cannot be empty").max(100).optional(),
    sortOrder: z.number().int().min(0).optional(),
  }),
});

export const categoryParamSchema = z.object({
  params: z.object({
    id: z.string().uuid("Invalid category ID"),
  }),
});

export type CreateCategoryInput = z.infer<typeof createCategorySchema>["body"];
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>["body"];
