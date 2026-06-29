import { z } from "zod";

const hexColor = z
  .string()
  .regex(/^#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})$/, "Must be a valid hex color (e.g. #F97316)");

export const updateRestaurantSchema = z.object({
  body: z.object({
    // Restaurant Information (bilingual)
    nameAr: z.string().min(1, "Arabic name cannot be empty").max(100).optional(),
    nameEn: z.string().min(1, "English name cannot be empty").max(100).optional(),
    descriptionAr: z.string().max(500).nullish(),
    descriptionEn: z.string().max(500).nullish(),
    phone: z.string().max(20).nullish(),
    email: z.string().email("Invalid email address").nullish(),
    address: z.string().max(200).nullish(),

    // Branding
    logo: z.string().url("Invalid logo URL").nullish(),
    coverImage: z.string().url("Invalid cover image URL").nullish(),

    // Business
    currency: z.string().length(3, "Currency must be a 3-letter code (e.g. USD)").optional(),
    language: z.string().min(2).max(10).optional(),
    workingHours: z.string().max(200).nullish(),

    // Social
    instagram: z.string().url("Invalid URL").nullish(),
    facebook: z.string().url("Invalid URL").nullish(),
    tiktok: z.string().url("Invalid URL").nullish(),
    website: z.string().url("Invalid URL").nullish(),

    // Appearance
    primaryColor: hexColor.optional(),
    secondaryColor: hexColor.optional(),

    // Template
    selectedTemplateId: z.string().uuid("Invalid template ID").nullish(),
  }),
});

export type UpdateRestaurantInput = z.infer<typeof updateRestaurantSchema>["body"];
