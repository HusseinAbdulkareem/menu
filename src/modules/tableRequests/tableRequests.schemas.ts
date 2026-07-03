import { z } from "zod";

export const tableRequestTypeSchema = z.enum(["waiter", "water", "bill", "help"]);
export const tableRequestStatusSchema = z.enum(["pending", "in_progress", "completed"]);

export const createTableRequestSchema = z.object({
  body: z.object({
    restaurantSlug: z
      .string()
      .min(1, "Restaurant slug is required")
      .max(100, "Slug too long")
      .regex(/^[a-z0-9-]+$/, "Invalid slug — use lowercase letters, digits, and hyphens only"),
    // The table's qrCode — the identifier a customer's QR scan resolves to.
    tableCode: z.string().min(1, "Table code is required").max(100, "Table code too long"),
    type: tableRequestTypeSchema,
  }),
});

export const listTableRequestsSchema = z.object({
  query: z.object({
    status: tableRequestStatusSchema.optional(),
    limit: z
      .string()
      .regex(/^\d+$/, "limit must be a positive integer")
      .optional(),
  }),
});

export const updateTableRequestSchema = z.object({
  params: z.object({
    id: z.string().uuid("Invalid table request ID"),
  }),
  body: z.object({
    status: tableRequestStatusSchema,
  }),
});

export const tableRequestParamSchema = z.object({
  params: z.object({
    id: z.string().uuid("Invalid table request ID"),
  }),
});

export type CreateTableRequestInput = z.infer<typeof createTableRequestSchema>["body"];
export type ListTableRequestsQuery = z.infer<typeof listTableRequestsSchema>["query"];
export type UpdateTableRequestInput = z.infer<typeof updateTableRequestSchema>["body"];
