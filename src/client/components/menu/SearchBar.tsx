"use client";

import { Input } from "antd";
import { Search } from "lucide-react";
import type { MenuLang } from "@/client/types/menu";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  lang: MenuLang;
}

export function SearchBar({ value, onChange, lang }: SearchBarProps) {
  return (
    <Input
      prefix={<Search size={16} className="text-slate-400" />}
      placeholder={lang === "ar" ? "ابحث عن طبق..." : "Search for a dish..."}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      allowClear
      className="rounded-full"
      size="large"
    />
  );
}
