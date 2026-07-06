import { z } from "zod";
import { timeStringSchema } from "../../validators";
import { WEEKDAYS } from "../../utils/restaurantStatus";

const hexColor = z
  .string()
  .regex(/^#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})$/, "Must be a valid hex color (e.g. #F97316)");

const weekdaySchema = z.enum(WEEKDAYS);

const openingHoursShape = {
  openingTime: timeStringSchema("openingTime").nullish(),
  closingTime: timeStringSchema("closingTime").nullish(),
  closedDays: z.array(weekdaySchema).max(7, "closedDays cannot list more than 7 days").nullish(),
  timezone: z.string().min(1, "timezone cannot be empty").max(64).nullish(),
};

type OpeningHoursShape = {
  openingTime?: string | null;
  closingTime?: string | null;
};

/**
 * openingTime/closingTime are a pair: a request must either set both to a
 * valid HH:mm value, clear both to null, or touch neither — never leave one
 * defined and the other missing/undefined, which would make the restaurant's
 * open/closed status impossible to compute.
 */
function validateOpeningHours(data: OpeningHoursShape, ctx: z.RefinementCtx): void {
  const hasOpening = data.openingTime !== undefined;
  const hasClosing = data.closingTime !== undefined;

  if (hasOpening !== hasClosing) {
    ctx.addIssue({
      code: "custom",
      path: [hasOpening ? "closingTime" : "openingTime"],
      message: "openingTime and closingTime must be provided together",
    });
    return;
  }

  if (hasOpening && hasClosing) {
    const bothNull = data.openingTime === null && data.closingTime === null;
    const bothSet = typeof data.openingTime === "string" && typeof data.closingTime === "string";

    if (!bothNull && !bothSet) {
      ctx.addIssue({
        code: "custom",
        path: ["closingTime"],
        message: "openingTime and closingTime must both be set or both be cleared (null)",
      });
      return;
    }

    if (bothSet && data.openingTime === data.closingTime) {
      ctx.addIssue({
        code: "custom",
        path: ["closingTime"],
        message: "closingTime must differ from openingTime",
      });
    }
  }
}

// Shared with the Super Admin restaurant-update endpoint so both surfaces
// enforce identical field rules (hex colors, URLs, opening-hours pairing).
export const restaurantUpdateBodyShape = z
  .object({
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

    // Opening hours
    ...openingHoursShape,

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
  })
  .superRefine(validateOpeningHours);

export const updateRestaurantSchema = z.object({
  body: restaurantUpdateBodyShape,
});

export type UpdateRestaurantInput = z.infer<typeof updateRestaurantSchema>["body"];

// ─── Menu theme ─────────────────────────────────────────────────────────────
// Fixed set of client-menu visual themes. Distinct from `selectedTemplateId`
// (a foreign key into the Template table) — this is a plain enum column with
// no related table.
export const MENU_THEMES = [
  "default",
  "elegant",
  "modernCafe",
  "fastFood",
  "luxuryArabic",
  "japaneseMinimal",
  "streetFood",
] as const;

export type MenuTheme = (typeof MENU_THEMES)[number];

export const updateRestaurantThemeSchema = z.object({
  body: z.object({
    menuTheme: z.enum(MENU_THEMES, {
      message: `menuTheme must be one of: ${MENU_THEMES.join(", ")}`,
    }),
  }),
});

export type UpdateRestaurantThemeInput = z.infer<typeof updateRestaurantThemeSchema>["body"];
