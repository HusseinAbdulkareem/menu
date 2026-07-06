"use client";

import { useContext } from "react";
import { MenuThemeContext } from "./ThemeProvider";
import type { MenuTheme } from "./types";

export function useMenuTheme(): MenuTheme {
  const theme = useContext(MenuThemeContext);
  if (!theme) {
    throw new Error("useMenuTheme must be used within a <ThemeProvider>");
  }
  return theme;
}
