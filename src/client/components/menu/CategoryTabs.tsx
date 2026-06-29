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
  primaryColor,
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
    <div
      ref={scrollRef}
      className="flex gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
    >
      {categories.map((cat) => {
        const isActive = activeCategory === cat.id;
        const label = lang === "ar" ? cat.nameAr : cat.nameEn;
        return (
          <button
            key={cat.id}
            data-cat-id={cat.id}
            onClick={() => handleSelect(cat.id)}
            className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-black transition-all ${
              isActive
                ? "text-white shadow-sm"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
            style={isActive ? { backgroundColor: primaryColor } : undefined}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
