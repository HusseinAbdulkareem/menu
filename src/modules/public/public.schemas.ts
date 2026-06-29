import { z } from "zod";

export const publicMenuParamSchema = z.object({
  params: z.object({
    restaurantSlug: z
      .string()
      .min(1, "Restaurant slug is required")
      .max(100, "Slug too long")
      .regex(/^[a-z0-9-]+$/, "Invalid slug — use lowercase letters, digits, and hyphens only"),
  }),
});

export type PublicMenuParam = z.infer<typeof publicMenuParamSchema>["params"];
