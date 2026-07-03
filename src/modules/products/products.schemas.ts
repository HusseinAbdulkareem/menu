import { z } from "zod";

export const featuredTypeSchema = z.enum(["none", "chef_choice", "most_ordered"]);

export const listProductsSchema = z.object({
  query: z.object({
    search: z.string().optional(),
    categoryId: z.string().uuid("Invalid category ID").optional(),
    featured: z.enum(["true", "false"]).optional(),
    available: z.enum(["true", "false"]).optional(),
  }),
});

export const createProductSchema = z.object({
  body: z.object({
    nameAr: z.string().min(1, "Arabic name is required").max(200, "Arabic name cannot exceed 200 characters"),
    nameEn: z.string().min(1, "English name is required").max(200, "English name cannot exceed 200 characters"),
    descriptionAr: z.string().max(1000).nullish(),
    descriptionEn: z.string().max(1000).nullish(),
    price: z.number().positive("Price must be greater than 0"),
    image: z.string().url("Invalid image URL").nullish(),
    categoryId: z.string().uuid("Invalid category ID").nullish(),
    isAvailable: z.boolean().optional(),
    isFeatured: z.boolean().optional(),
    featuredType: featuredTypeSchema.optional(),
  }),
});

export const updateProductSchema = z.object({
  params: z.object({
    id: z.string().uuid("Invalid product ID"),
  }),
  body: z.object({
    nameAr: z.string().min(1, "Arabic name cannot be empty").max(200).optional(),
    nameEn: z.string().min(1, "English name cannot be empty").max(200).optional(),
    descriptionAr: z.string().max(1000).nullish(),
    descriptionEn: z.string().max(1000).nullish(),
    price: z.number().positive("Price must be greater than 0").optional(),
    image: z.string().url("Invalid image URL").nullish(),
    categoryId: z.string().uuid("Invalid category ID").nullish(),
    isAvailable: z.boolean().optional(),
    isFeatured: z.boolean().optional(),
    featuredType: featuredTypeSchema.optional(),
  }),
});

export const productParamSchema = z.object({
  params: z.object({
    id: z.string().uuid("Invalid product ID"),
  }),
});

export type CreateProductInput = z.infer<typeof createProductSchema>["body"];
export type UpdateProductInput = z.infer<typeof updateProductSchema>["body"];
