import { z } from "zod";

const selectionType = z.enum(["single", "multiple"]);

export const productIdParamSchema = z.object({
  params: z.object({
    productId: z.string().uuid("Invalid product ID"),
  }),
});

export const createOptionGroupSchema = z.object({
  params: z.object({
    productId: z.string().uuid("Invalid product ID"),
  }),
  body: z
    .object({
      nameAr: z.string().min(1, "Arabic name is required").max(100, "Arabic name cannot exceed 100 characters"),
      nameEn: z.string().min(1, "English name is required").max(100, "English name cannot exceed 100 characters"),
      selectionType: selectionType.optional(),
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

export const updateOptionGroupSchema = z.object({
  params: z.object({
    id: z.string().uuid("Invalid option group ID"),
  }),
  body: z
    .object({
      nameAr: z.string().min(1, "Arabic name cannot be empty").max(100).optional(),
      nameEn: z.string().min(1, "English name cannot be empty").max(100).optional(),
      selectionType: selectionType.optional(),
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

export const optionGroupParamSchema = z.object({
  params: z.object({
    id: z.string().uuid("Invalid option group ID"),
  }),
});

export const groupIdParamSchema = z.object({
  params: z.object({
    groupId: z.string().uuid("Invalid option group ID"),
  }),
});

export const createOptionValueSchema = z.object({
  params: z.object({
    groupId: z.string().uuid("Invalid option group ID"),
  }),
  body: z.object({
    nameAr: z.string().min(1, "Arabic name is required").max(100, "Arabic name cannot exceed 100 characters"),
    nameEn: z.string().min(1, "English name is required").max(100, "English name cannot exceed 100 characters"),
    priceAdjustment: z.number().optional(),
    sortOrder: z.number().int().min(0).optional(),
    isAvailable: z.boolean().optional(),
  }),
});

export const updateOptionValueSchema = z.object({
  params: z.object({
    id: z.string().uuid("Invalid option value ID"),
  }),
  body: z.object({
    nameAr: z.string().min(1, "Arabic name cannot be empty").max(100).optional(),
    nameEn: z.string().min(1, "English name cannot be empty").max(100).optional(),
    priceAdjustment: z.number().optional(),
    sortOrder: z.number().int().min(0).optional(),
    isAvailable: z.boolean().optional(),
  }),
});

export const optionValueParamSchema = z.object({
  params: z.object({
    id: z.string().uuid("Invalid option value ID"),
  }),
});

export type CreateOptionGroupInput = z.infer<typeof createOptionGroupSchema>["body"];
export type UpdateOptionGroupInput = z.infer<typeof updateOptionGroupSchema>["body"];
export type CreateOptionValueInput = z.infer<typeof createOptionValueSchema>["body"];
export type UpdateOptionValueInput = z.infer<typeof updateOptionValueSchema>["body"];
