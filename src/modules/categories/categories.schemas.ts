import { z } from "zod";
import { timeStringSchema } from "../../validators";

export const availabilityModeSchema = z.enum(["always", "scheduled"]);

const availabilityShape = {
  availabilityMode: availabilityModeSchema.optional(),
  availableFrom: timeStringSchema("availableFrom").nullish(),
  availableTo: timeStringSchema("availableTo").nullish(),
};

type AvailabilityShape = {
  availabilityMode?: "always" | "scheduled";
  availableFrom?: string | null;
  availableTo?: string | null;
};

/**
 * Enforces the scheduled/always contract: a "scheduled" category must carry
 * both a valid availableFrom and availableTo in the same request — partial
 * schedules are rejected rather than silently falling back to prior values.
 */
function validateAvailability(data: AvailabilityShape, ctx: z.RefinementCtx): void {
  if (data.availabilityMode !== "scheduled") return;

  if (!data.availableFrom) {
    ctx.addIssue({
      code: "custom",
      path: ["availableFrom"],
      message: "availableFrom is required when availabilityMode is scheduled",
    });
  }
  if (!data.availableTo) {
    ctx.addIssue({
      code: "custom",
      path: ["availableTo"],
      message: "availableTo is required when availabilityMode is scheduled",
    });
  }
  if (data.availableFrom && data.availableTo && data.availableFrom === data.availableTo) {
    ctx.addIssue({
      code: "custom",
      path: ["availableTo"],
      message: "availableTo must differ from availableFrom",
    });
  }
}

export const createCategorySchema = z.object({
  body: z
    .object({
      nameAr: z.string().min(1, "Arabic name is required").max(100, "Arabic name cannot exceed 100 characters"),
      nameEn: z.string().min(1, "English name is required").max(100, "English name cannot exceed 100 characters"),
      sortOrder: z.number().int().min(0).optional(),
      ...availabilityShape,
    })
    .superRefine(validateAvailability),
});

export const updateCategorySchema = z.object({
  params: z.object({
    id: z.string().uuid("Invalid category ID"),
  }),
  body: z
    .object({
      nameAr: z.string().min(1, "Arabic name cannot be empty").max(100).optional(),
      nameEn: z.string().min(1, "English name cannot be empty").max(100).optional(),
      sortOrder: z.number().int().min(0).optional(),
      ...availabilityShape,
    })
    .superRefine(validateAvailability),
});

export const categoryParamSchema = z.object({
  params: z.object({
    id: z.string().uuid("Invalid category ID"),
  }),
});

export type CreateCategoryInput = z.infer<typeof createCategorySchema>["body"];
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>["body"];
