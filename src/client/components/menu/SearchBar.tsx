"use client";

import { Search, X } from "lucide-react";
import type { MenuLang } from "@/client/types/menu";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  lang: MenuLang;
}

export function SearchBar({ value, onChange, lang }: SearchBarProps) {
  const isRtl = lang === "ar";

  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-0 rounded-[2rem] bg-gradient-to-r from-orange-200/35 via-white/70 to-slate-200/35 blur-xl" />
      <div className="relative rounded-[2rem] border border-white/75 bg-white/70 shadow-[0_18px_55px_rgba(15,23,42,0.12)] backdrop-blur-2xl transition focus-within:border-orange-300 focus-within:bg-white/85 focus-within:shadow-[0_22px_70px_rgba(249,115,22,0.18)]">
        <span
          className={`pointer-events-none absolute top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-[0_12px_28px_rgba(249,115,22,0.34)] ${
            isRtl ? "right-2.5" : "left-2.5"
          }`}
        >
          <Search size={20} strokeWidth={2.5} />
        </span>

        <input
          type="search"
          aria-label={isRtl ? "البحث في القائمة" : "Search menu"}
          placeholder={isRtl ? "ابحث عن طبق..." : "Search for a dish..."}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          dir={isRtl ? "rtl" : "ltr"}
          className={`h-16 w-full rounded-[2rem] border-0 bg-transparent text-base font-bold text-slate-900 outline-none placeholder:text-slate-400 ${
            isRtl ? "pr-20 pl-14 text-right" : "pl-20 pr-14 text-left"
          }`}
        />

        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label={isRtl ? "مسح البحث" : "Clear search"}
            className={`absolute top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-slate-900/5 text-slate-500 transition hover:bg-orange-100 hover:text-orange-600 ${
              isRtl ? "left-3" : "right-3"
            }`}
          >
            <X size={17} />
          </button>
        )}
      </div>
    </div>
  );
}
