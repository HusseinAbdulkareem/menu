import { create } from "zustand";

export type Lang = "ar" | "en";

const LANG_KEY = "menuflow_lang";

function getStoredLang(): Lang {
  try {
    const v = localStorage.getItem(LANG_KEY);
    return v === "en" ? "en" : "ar";
  } catch {
    return "ar";
  }
}

interface LangState {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

// Apply direction synchronously at module-load time so the first paint is
// already correct — no RTL→LTR flicker after React hydrates.
const _initial = getStoredLang();
document.documentElement.dir = _initial === "ar" ? "rtl" : "ltr";
document.documentElement.lang = _initial;

export const useLangStore = create<LangState>()((set) => ({
  lang: _initial,
  setLang: (lang) => {
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
    set({ lang });
  },
}));
