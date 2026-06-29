import { Empty } from "antd";
import type { MenuLang } from "@/client/types/menu";

interface EmptyStateProps {
  lang?: MenuLang;
  message?: string;
}

export function EmptyState({ lang = "ar", message }: EmptyStateProps) {
  const defaultMsg =
    message ?? (lang === "ar" ? "لا توجد منتجات متاحة حالياً" : "No products available");
  return (
    <div className="rounded-3xl bg-white p-8 shadow-sm">
      <Empty description={defaultMsg} />
    </div>
  );
}
