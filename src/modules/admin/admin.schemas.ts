import { z } from "zod";
import { restaurantUpdateBodyShape } from "../restaurants/restaurants.schemas";

export const restaurantStatusSchema = z.enum(["active", "suspended"]);

export const adminRestaurantParamSchema = z.object({
  params: z.object({
    id: z.string().uuid("Invalid restaurant ID"),
  }),
});

export const adminListRestaurantsSchema = z.object({
  query: z.object({
    search: z.string().max(200).optional(),
    page: z.string().regex(/^\d+$/, "page must be a positive integer").optional(),
    limit: z.string().regex(/^\d+$/, "limit must be a positive integer").optional(),
    status: restaurantStatusSchema.optional(),
    // Reserved for a future subscription-plan feature — accepted now so
    // dashboard clients can start sending it, but not yet backed by a
    // column/filter since no Plan concept exists in the schema yet.
    plan: z.string().max(50).optional(),
  }),
});

export const adminCreateRestaurantSchema = z.object({
  body: z.object({
    nameAr: z.string().min(1, "Arabic name is required").max(100, "Arabic name cannot exceed 100 characters"),
    nameEn: z.string().min(1, "English name is required").max(100, "English name cannot exceed 100 characters"),
    ownerFullName: z.string().min(1, "Owner full name is required").max(100),
    ownerEmail: z.string().email("Invalid email address"),
  }),
});

export const adminUpdateRestaurantSchema = z.object({
  params: z.object({
    id: z.string().uuid("Invalid restaurant ID"),
  }),
  body: z.object({
    restaurant: restaurantUpdateBodyShape.optional(),
    owner: z
      .object({
        fullName: z.string().min(1, "Full name cannot be empty").max(100).optional(),
        email: z.string().email("Invalid email address").optional(),
      })
      .optional(),
    status: restaurantStatusSchema.optional(),
  }),
});

export type AdminListRestaurantsQuery = z.infer<typeof adminListRestaurantsSchema>["query"];
export type AdminCreateRestaurantInput = z.infer<typeof adminCreateRestaurantSchema>["body"];
export type AdminUpdateRestaurantInput = z.infer<typeof adminUpdateRestaurantSchema>["body"];

// ─── Users ────────────────────────────────────────────────────────────────────

export const userRoleSchema = z.enum(["super_admin", "admin"]);
export const userStatusSchema = z.enum(["active", "suspended"]);

export const adminUserParamSchema = z.object({
  params: z.object({
    id: z.string().uuid("Invalid user ID"),
  }),
});

export const adminListUsersSchema = z.object({
  query: z.object({
    search: z.string().max(200).optional(),
    page: z.string().regex(/^\d+$/, "page must be a positive integer").optional(),
    limit: z.string().regex(/^\d+$/, "limit must be a positive integer").optional(),
    role: userRoleSchema.optional(),
    status: userStatusSchema.optional(),
  }),
});

export type AdminListUsersQuery = z.infer<typeof adminListUsersSchema>["query"];

export const adminCreateUserSchema = z.object({
  body: z
    .object({
      fullName: z.string().min(1, "Full name is required").max(100),
      email: z.string().email("Invalid email address"),
      role: userRoleSchema,
      restaurantId: z.string().uuid("Invalid restaurant ID").optional(),
    })
    .superRefine((data, ctx) => {
      if (data.role === "admin" && !data.restaurantId) {
        ctx.addIssue({
          code: "custom",
          path: ["restaurantId"],
          message: "Restaurant is required for Restaurant Admin",
        });
      }
      if (data.role === "super_admin" && data.restaurantId) {
        ctx.addIssue({
          code: "custom",
          path: ["restaurantId"],
          message: "Super Admin cannot be assigned a restaurant",
        });
      }
    }),
});

export const adminUpdateUserSchema = z.object({
  params: z.object({
    id: z.string().uuid("Invalid user ID"),
  }),
  body: z
    .object({
      fullName: z.string().min(1, "Full name cannot be empty").max(100).optional(),
      email: z.string().email("Invalid email address").optional(),
      role: userRoleSchema.optional(),
      restaurantId: z.string().uuid("Invalid restaurant ID").optional(),
      status: userStatusSchema.optional(),
    })
    .superRefine((data, ctx) => {
      if (data.role === "super_admin" && data.restaurantId) {
        ctx.addIssue({
          code: "custom",
          path: ["restaurantId"],
          message: "Super Admin cannot be assigned a restaurant",
        });
      }
    }),
});

export const adminUserStatusSchema = z.object({
  params: z.object({
    id: z.string().uuid("Invalid user ID"),
  }),
  body: z.object({
    status: userStatusSchema,
  }),
});

export type AdminCreateUserInput = z.infer<typeof adminCreateUserSchema>["body"];
export type AdminUpdateUserInput = z.infer<typeof adminUpdateUserSchema>["body"];
export type AdminUserStatusInput = z.infer<typeof adminUserStatusSchema>["body"];
