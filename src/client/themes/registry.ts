import type { MenuTheme } from "./types";
import { defaultTheme } from "./defaultTheme";
import { elegantTheme } from "./elegantTheme";
import { modernCafeTheme } from "./modernCafeTheme";
import { fastFoodTheme } from "./fastFoodTheme";
import { luxuryArabicTheme } from "./luxuryArabicTheme";
import { japaneseMinimalTheme } from "./japaneseMinimalTheme";
import { streetFoodTheme } from "./streetFoodTheme";

export const DEFAULT_THEME_ID = "default";

/**
 * All themes available to the public menu, keyed by theme id. Future phases
 * will resolve `restaurant.selectedTemplateId` (or a future `themeId` field)
 * against this registry — for now selection is a temporary hardcoded
 * constant in ThemeProvider.tsx.
 */
export const themeRegistry: Record<string, MenuTheme> = {
  [DEFAULT_THEME_ID]: defaultTheme,
  elegant: elegantTheme,
  modernCafe: modernCafeTheme,
  fastFood: fastFoodTheme,
  luxuryArabic: luxuryArabicTheme,
  japaneseMinimal: japaneseMinimalTheme,
  streetFood: streetFoodTheme,
};

export function getMenuTheme(themeId?: string | null): MenuTheme {
  if (themeId && themeRegistry[themeId]) {
    return themeRegistry[themeId];
  }
  return themeRegistry[DEFAULT_THEME_ID];
}
