import Link from "next/link";
import { AtSign, ExternalLink, Globe2, Music2, Sparkles } from "lucide-react";
import type { MenuLang } from "@/client/types/menu";

interface RestaurantFooterProps {
  lang: MenuLang;
}

export function RestaurantFooter({ lang }: RestaurantFooterProps) {
  const isRtl = lang === "ar";
  const year = new Date().getFullYear();
  const socialItems = isRtl
    ? [
        { label: "إنستغرام", icon: AtSign },
        { label: "فيسبوك", icon: Globe2 },
        { label: "تيك توك", icon: Music2 },
        { label: "الموقع الإلكتروني", icon: ExternalLink },
      ]
    : [
        { label: "Instagram", icon: AtSign },
        { label: "Facebook", icon: Globe2 },
        { label: "TikTok", icon: Music2 },
        { label: "Website", icon: ExternalLink },
      ];

  return (
    <footer className="mt-10 overflow-hidden bg-[#0F0F10] text-white" dir={isRtl ? "rtl" : "ltr"}>
      <div className="relative mx-auto max-w-3xl px-5 py-10 text-center">
        <div className="pointer-events-none absolute left-1/2 top-0 h-40 w-72 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.18)_0%,rgba(249,115,22,0)_70%)]" />

        <div className="relative">
          <Link
            href="/"
            className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.06] px-5 py-3 text-sm font-black text-white/78 shadow-[0_18px_50px_rgba(0,0,0,0.24)] backdrop-blur-xl transition hover:border-orange-300/40 hover:text-white"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-[0_12px_28px_rgba(249,115,22,0.3)]">
              <Sparkles size={16} />
            </span>
            {isRtl ? "مشغل بواسطة MenuFlow" : "Powered by MenuFlow"}
          </Link>

          <div className="mt-7 flex justify-center gap-3">
            {socialItems.map(({ label, icon: Icon }) => (
              <span
                key={label}
                aria-label={label}
                title={label}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.06] text-white/62 shadow-[0_12px_34px_rgba(0,0,0,0.18)] backdrop-blur-xl transition hover:border-orange-300/40 hover:text-orange-300"
              >
                <Icon size={18} />
              </span>
            ))}
          </div>

          <div className="mx-auto mt-7 h-px max-w-xs bg-gradient-to-r from-transparent via-white/14 to-transparent" />

          <p className="mt-6 text-xs font-bold tracking-[0.22em] text-white/42">
            {isRtl
              ? `© ${year} MenuFlow. جميع الحقوق محفوظة.`
              : `© ${year} MenuFlow. All rights reserved.`}
          </p>
        </div>
      </div>
    </footer>
  );
}
