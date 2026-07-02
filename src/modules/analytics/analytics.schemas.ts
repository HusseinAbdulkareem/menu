import { z } from "zod";

export const menuVisitsQuerySchema = z.object({
  query: z.object({
    days: z
      .string()
      .regex(/^\d+$/, "days must be a positive integer")
      .optional(),
  }),
});

export type MenuVisitsQuery = z.infer<typeof menuVisitsQuerySchema>["query"];
