import { z } from "zod";

export const productIdParamSchema = z.object({
  params: z.object({
    productId: z.string().uuid("Invalid product ID"),
  }),
});

export const createExtraGroupSchema = z.object({
  params: z.object({
    productId: z.string().uuid("Invalid product ID"),
  }),
  body: z
    .object({
      nameAr: z.string().min(1, "Arabic name is required").max(100, "Arabic name cannot exceed 100 characters"),
      nameEn: z.string().min(1, "English name is required").max(100, "English name cannot exceed 100 characters"),
      isRequired: z.boolean().optional(),
      minSelections: z.number().int().min(0).optional(),
      maxSelections: z.number().int().min(1).optional(),
      sortOrder: z.number().int().min(0).optional(),
    })
    .refine(
      (data) => data.minSelections === undefined || data.maxSelections === undefined || data.minSelections <= data.maxSelections,
      { message: "minSelections cannot be greater than maxSelections", path: ["minSelections"] },
    ),
});

export const updateExtraGroupSchema = z.object({
  params: z.object({
    id: z.string().uuid("Invalid extra group ID"),
  }),
  body: z
    .object({
      nameAr: z.string().min(1, "Arabic name cannot be empty").max(100).optional(),
      nameEn: z.string().min(1, "English name cannot be empty").max(100).optional(),
      isRequired: z.boolean().optional(),
      minSelections: z.number().int().min(0).optional(),
      maxSelections: z.number().int().min(1).optional(),
      sortOrder: z.number().int().min(0).optional(),
    })
    .refine(
      (data) => data.minSelections === undefined || data.maxSelections === undefined || data.minSelections <= data.maxSelections,
      { message: "minSelections cannot be greater than maxSelections", path: ["minSelections"] },
    ),
});

export const extraGroupParamSchema = z.object({
  params: z.object({
    id: z.string().uuid("Invalid extra group ID"),
  }),
});

export const groupIdParamSchema = z.object({
  params: z.object({
    groupId: z.string().uuid("Invalid extra group ID"),
  }),
});

export const createExtraSchema = z.object({
  params: z.object({
    groupId: z.string().uuid("Invalid extra group ID"),
  }),
  body: z.object({
    nameAr: z.string().min(1, "Arabic name is required").max(100, "Arabic name cannot exceed 100 characters"),
    nameEn: z.string().min(1, "English name is required").max(100, "English name cannot exceed 100 characters"),
    price: z.number().min(0, "Price cannot be negative").optional(),
    sortOrder: z.number().int().min(0).optional(),
    isAvailable: z.boolean().optional(),
  }),
});

export const updateExtraSchema = z.object({
  params: z.object({
    id: z.string().uuid("Invalid extra ID"),
  }),
  body: z.object({
    nameAr: z.string().min(1, "Arabic name cannot be empty").max(100).optional(),
    nameEn: z.string().min(1, "English name cannot be empty").max(100).optional(),
    price: z.number().min(0, "Price cannot be negative").optional(),
    sortOrder: z.number().int().min(0).optional(),
    isAvailable: z.boolean().optional(),
  }),
});

export const extraParamSchema = z.object({
  params: z.object({
    id: z.string().uuid("Invalid extra ID"),
  }),
});

export type CreateExtraGroupInput = z.infer<typeof createExtraGroupSchema>["body"];
export type UpdateExtraGroupInput = z.infer<typeof updateExtraGroupSchema>["body"];
export type CreateExtraInput = z.infer<typeof createExtraSchema>["body"];
export type UpdateExtraInput = z.infer<typeof updateExtraSchema>["body"];
