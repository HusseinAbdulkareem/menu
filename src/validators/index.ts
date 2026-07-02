import { z } from "zod";

export const HHMM_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;

/**
 * Reusable "HH:mm" string schema — shared by category scheduling and
 * restaurant opening hours so the format rule and its error message only
 * live in one place.
 */
export function timeStringSchema(label: string) {
  return z.string().regex(HHMM_PATTERN, `${label} must be in HH:mm format (e.g. 09:00)`);
}

export const paginationSchema = z.object({
  query: z.object({
    page: z.coerce.number().int().positive().default(1),
    limit: z.coerce.number().int().positive().max(100).default(20),
  }),
});

export const uuidParamSchema = z.object({
  params: z.object({
    id: z.string().uuid("Invalid ID format"),
  }),
});
