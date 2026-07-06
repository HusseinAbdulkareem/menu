import { create } from "zustand";
import { DEFAULT_MENU_THEME, MENU_THEMES, type MenuTheme } from "@/data/menuThemeMap";
import { useRestaurantSettingsStore } from "./useRestaurantSettingsStore";

function isMenuTheme(value: string | null | undefined): value is MenuTheme {
  return !!value && (MENU_THEMES as readonly string[]).includes(value);
}

interface AppearanceState {
  currentMenuTheme: MenuTheme;
  isInitialized: boolean;
  pendingSlug: string | null;
}

interface AppearanceActions {
  initializeFromServer: (menuTheme: string | null | undefined) => void;
  selectTemplate: (slug: string, menuTheme: MenuTheme) => Promise<void>;
}

export const useAppearanceStore = create<AppearanceState & AppearanceActions>()((set, get) => ({
  currentMenuTheme: DEFAULT_MENU_THEME,
  isInitialized: false,
  pendingSlug: null,

  initializeFromServer: (menuTheme) => {
    set({
      currentMenuTheme: isMenuTheme(menuTheme) ? menuTheme : DEFAULT_MENU_THEME,
      isInitialized: true,
    });
  },

  selectTemplate: async (slug, menuTheme) => {
    if (get().pendingSlug || menuTheme === get().currentMenuTheme) return;

    set({ pendingSlug: slug });
    try {
      await useRestaurantSettingsStore.getState().updateTheme(menuTheme);
      set({ currentMenuTheme: menuTheme });
    } finally {
      set({ pendingSlug: null });
    }
  },
}));
