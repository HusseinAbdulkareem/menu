"use client";

import { createContext, useMemo } from "react";
import type { ReactNode } from "react";
import type { MenuTheme } from "./types";
import { getMenuTheme } from "./registry";

export const MenuThemeContext = createContext<MenuTheme | null>(null);

interface MenuThemeProviderProps {
  /**
   * Theme id to resolve from the registry — the restaurant owner's saved
   * `menuTheme`. `getMenuTheme` falls back to the default theme for
   * null/undefined/empty/unknown values, so this is safe to pass through
   * as-is.
   */
  themeId?: string | null;
  children: ReactNode;
}

export function ThemeProvider({ themeId, children }: MenuThemeProviderProps) {
  const theme = useMemo(() => getMenuTheme(themeId), [themeId]);

  return (
    <MenuThemeContext.Provider value={theme}>
      {children}
    </MenuThemeContext.Provider>
  );
}
