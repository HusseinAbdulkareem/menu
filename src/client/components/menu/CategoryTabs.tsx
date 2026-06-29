"use client";

import { useRef } from "react";
import type { MenuLang } from "@/client/types/menu";

export interface TabCategory {
  id: string;
  nameAr: string;
  nameEn: string;
}

interface CategoryTabsProps {
  categories: TabCategory[];
  activeCategory: string;
  onSelect: (id: string) => void;
  primaryColor: string;
  lang: MenuLang;
}

export function CategoryTabs({
  categories,
  activeCategory,
  onSelect,
  primaryColor: _primaryColor,
  lang,
}: CategoryTabsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleSelect = (id: string) => {
    onSelect(id);
    const activeEl = scrollRef.current?.querySelector(
      `[data-cat-id="${id}"]`,
    ) as HTMLElement | null;
    activeEl?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white/90 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white/90 to-transparent" />

      <div
        ref={scrollRef}
        className="flex gap-2.5 overflow-x-auto px-4 py-4 [scrollbar-width:none] [-ms-overflow-style:none] sm:justify-center [&::-webkit-scrollbar]:hidden"
      >
        {categories.map((cat) => {
          const isActive = activeCategory === cat.id;
          const label = lang === "ar" ? cat.nameAr : cat.nameEn;
          return (
            <button
              key={cat.id}
              data-cat-id={cat.id}
              onClick={() => handleSelect(cat.id)}
              className={`relative shrink-0 overflow-hidden rounded-full px-5 py-3 text-sm font-black shadow-sm outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 ${
                isActive
                  ? "scale-[1.03] bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-[0_14px_34px_rgba(249,115,22,0.32)]"
                  : "bg-slate-100/90 text-slate-600 hover:-translate-y-0.5 hover:bg-slate-200 hover:text-slate-800"
              }`}
            >
              {isActive && (
                <span className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.35),transparent_55%)]" />
              )}
              <span className="relative">{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
