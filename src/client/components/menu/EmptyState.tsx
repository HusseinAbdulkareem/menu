import { SearchX } from "lucide-react";
import type { MenuLang } from "@/client/types/menu";

interface EmptyStateProps {
  lang?: MenuLang;
  message?: string;
}

export function EmptyState({ lang = "ar", message }: EmptyStateProps) {
  const defaultMsg =
    message ?? (lang === "ar" ? "لا توجد منتجات متاحة حالياً" : "No products available");
  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-white bg-white/88 p-8 text-center shadow-sm backdrop-blur-xl">
      <div className="pointer-events-none absolute left-1/2 top-0 h-32 w-64 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(10,79,57,0.1)_0%,rgba(10,79,57,0)_70%)]" />
      <div className="relative mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#0A4F39] text-[#FFD85C]">
        <SearchX size={24} aria-hidden="true" />
      </div>
      <p className="relative mx-auto mt-4 max-w-md text-sm font-black leading-7 text-slate-600">
        {defaultMsg}
      </p>
    </div>
  );
}
