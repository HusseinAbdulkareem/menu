/**
 * `menuTheme` is a separate concept from the Appearance gallery's template
 * cards (@/data/templates.ts): it's the fixed enum column the backend
 * persists (see backend-api MENU_THEMES) and the id the public client
 * resolves against its own theme engine (client/src/client/themes/registry.ts).
 * This maps each gallery card to the client theme it visually matches.
 */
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

export const DEFAULT_MENU_THEME: MenuTheme = "default";

export const TEMPLATE_TO_MENU_THEME: Record<string, MenuTheme> = {
  "luxe-dining": "elegant",
  "cafe-bloom": "modernCafe",
  "burger-lab": "fastFood",
  "sushi-minimal": "japaneseMinimal",
  "sweet-studio": "streetFood",
  "levant-table": "luxuryArabic",
};
