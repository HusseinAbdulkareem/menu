import { z } from "zod";

export const createTableSchema = z.object({
  body: z.object({
    name: z.string().min(1, "Name is required").max(100, "Name cannot exceed 100 characters"),
    capacity: z.number().int().min(1, "Capacity must be at least 1").optional(),
  }),
});

export const updateTableSchema = z.object({
  params: z.object({
    id: z.string().uuid("Invalid table ID"),
  }),
  body: z.object({
    name: z.string().min(1, "Name cannot be empty").max(100).optional(),
    capacity: z.number().int().min(1, "Capacity must be at least 1").optional(),
    isActive: z.boolean().optional(),
  }),
});

export const tableParamSchema = z.object({
  params: z.object({
    id: z.string().uuid("Invalid table ID"),
  }),
});

export type CreateTableInput = z.infer<typeof createTableSchema>["body"];
export type UpdateTableInput = z.infer<typeof updateTableSchema>["body"];
