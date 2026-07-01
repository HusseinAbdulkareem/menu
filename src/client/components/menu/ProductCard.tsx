"use client";

import Image from "next/image";
import { useState } from "react";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ChefHat, Flame, Leaf, Plus, ShoppingBag, Sparkles, XCircle } from "lucide-react";
import type { MenuLang, PublicProduct } from "@/client/types/menu";
import { slideUp } from "@/client/lib/animations";
import { getProductGradient } from "@/client/lib/gradient";

interface ProductCardProps {
  product: PublicProduct;
  currency: string;
  lang: MenuLang;
  primaryColor: string;
  onClick: () => void;
}

export function ProductCard({
  product,
  currency,
  lang,
  primaryColor,
  onClick,
}: ProductCardProps) {
  const isRtl = lang === "ar";
  const name = isRtl ? product.nameAr : product.nameEn;
  const description = isRtl ? product.descriptionAr : product.descriptionEn;
  const gradient = getProductGradient(product.id);
  const badges = getProductBadges(product, isRtl);
  const addToCartLabel = isRtl ? "عرض التفاصيل" : "View details";
  const formattedPrice = formatPrice(product.price, currency);

  return (
    <motion.button
      type="button"
      variants={slideUp}
      whileHover={{
        y: -8,
        scale: 1.012,
        transition: { duration: 0.24, ease: [0.16, 1, 0.3, 1] },
      }}
      whileTap={{
        scale: 0.985,
        transition: { duration: 0.16, ease: [0.16, 1, 0.3, 1] },
      }}
      className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-[1.65rem] border border-white bg-white text-start shadow-[0_14px_40px_rgba(15,23,42,0.08)] transition hover:border-[#0A4F39]/25 hover:shadow-[0_28px_70px_rgba(15,23,42,0.16)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4F39] focus-visible:ring-offset-2"
      onClick={onClick}
      aria-label={isRtl ? `عرض تفاصيل ${name}` : `View details for ${name}`}
    >
      <div className="hidden h-full flex-col md:flex">
        <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
          <ProductImage
            product={product}
            name={name}
            gradient={gradient}
            className="transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/28 via-transparent to-white/5" />
          {badges.length > 0 && (
            <div className="absolute inset-x-4 top-4 flex flex-wrap gap-2">
              {badges.slice(0, 2).map((badge) => (
                <span
                  key={badge.label}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-black shadow-[0_12px_26px_rgba(15,23,42,0.16)] backdrop-blur-xl ${badge.className}`}
                >
                  {badge.icon}
                  {badge.label}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="min-h-[88px]">
            <h3 className="line-clamp-2 text-2xl font-black leading-tight tracking-tight text-[#13201D]">
              {name}
            </h3>

            {description && (
              <p className="mt-3 line-clamp-2 text-sm font-semibold leading-6 text-slate-500">
                {description}
              </p>
            )}
          </div>

          <div className="mt-auto flex items-end justify-between gap-4 border-t border-slate-100 pt-5">
            <p className="shrink-0 text-2xl font-black leading-none" dir="ltr" style={{ color: primaryColor }}>
              {formattedPrice}
            </p>
            <span className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0A4F39] px-4 text-xs font-black text-white shadow-[0_14px_30px_rgba(10,79,57,0.22)] transition group-hover:bg-[#083D2E]">
              <Plus size={15} />
              {addToCartLabel}
            </span>
          </div>
        </div>
      </div>

      <div className="flex min-h-[188px] overflow-hidden md:hidden">
        <div className="relative min-h-full w-[38%] min-w-[132px] shrink-0 overflow-hidden bg-slate-100">
          <ProductImage product={product} name={name} gradient={gradient} />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/28 via-transparent to-transparent" />
          {badges[0] && (
            <span
              className={`absolute top-2 inline-flex max-w-[calc(100%-16px)] items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-black shadow-sm backdrop-blur-xl ${
                isRtl ? "right-2" : "left-2"
              } ${badges[0].className}`}
            >
              {badges[0].icon}
              <span className="truncate">{badges[0].label}</span>
            </span>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-between p-4">
          <div>
            <h3 className="line-clamp-2 text-xl font-black leading-tight tracking-tight text-[#083D2E]">
              {name}
            </h3>

            {description && (
              <p className="mt-2 line-clamp-2 text-sm font-semibold leading-6 text-slate-500">
                {description}
              </p>
            )}
          </div>

          <div className="mt-4 flex items-center justify-between gap-3">
            <p className="shrink-0 text-xl font-black leading-none" dir="ltr" style={{ color: primaryColor }}>
              {formattedPrice}
            </p>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#0A4F39] text-white shadow-[0_12px_26px_rgba(10,79,57,0.22)]">
              <Plus size={18} />
              <span className="sr-only">{addToCartLabel}</span>
            </span>
          </div>
        </div>
      </div>
    </motion.button>
  );
}

function ProductImage({
  product,
  name,
  gradient,
  className = "",
}: {
  product: PublicProduct;
  name: string;
  gradient: string;
  className?: string;
}) {
  const [loaded, setLoaded] = useState(false);

  if (product.image) {
    return (
      <>
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200" />
        <Image
          src={product.image}
          alt={name}
          fill
          unoptimized
          loading="lazy"
          sizes="(min-width: 1024px) 42vw, (min-width: 768px) 50vw, 38vw"
          onLoad={() => setLoaded(true)}
          className={`object-cover transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"} ${product.isAvailable ? "" : "grayscale"} ${className}`}
        />
      </>
    );
  }

  return (
    <div
      className={`relative grid h-full w-full place-items-center bg-gradient-to-br ${gradient}`}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.42),transparent_52%)]" />
      <div className="relative grid h-16 w-16 place-items-center rounded-3xl border border-white/40 bg-white/18 text-white shadow-[0_18px_42px_rgba(15,23,42,0.18)] backdrop-blur-xl">
        <ShoppingBag size={32} className="drop-shadow-lg" />
      </div>
    </div>
  );
}

function formatPrice(price: string, currency: string) {
  const parsed = Number(price);
  const amount = Number.isFinite(parsed)
    ? new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(
        parsed,
      )
    : price;

  return `${amount} ${currency}`;
}

function getProductBadges(product: PublicProduct, isRtl: boolean) {
  const searchable = `${product.nameAr} ${product.nameEn} ${product.descriptionAr ?? ""} ${product.descriptionEn ?? ""}`.toLowerCase();
  const badges: {
    label: string;
    icon: ReactNode;
    className: string;
  }[] = [];

  if (!product.isAvailable) {
    badges.push({
      label: isRtl ? "غير متوفر" : "Unavailable",
      icon: <XCircle size={13} />,
      className: "border-slate-200/80 bg-white/92 text-slate-600",
    });
  }

  if (product.isFeatured) {
    badges.push({
      label: isRtl ? "توصية الشيف" : "Chef Recommendation",
      icon: <ChefHat size={13} />,
      className: "border-amber-200/80 bg-[#FFF4CC]/95 text-[#7A5A00]",
    });
  }

  if (searchable.includes("new") || searchable.includes("جديد")) {
    badges.push({
      label: isRtl ? "جديد" : "New",
      icon: <Sparkles size={13} />,
      className: "border-sky-200/80 bg-sky-50/95 text-sky-700",
    });
  }

  if (searchable.includes("vegetarian") || searchable.includes("vegan") || searchable.includes("نباتي")) {
    badges.push({
      label: isRtl ? "نباتي" : "Vegetarian",
      icon: <Leaf size={13} />,
      className: "border-emerald-200/80 bg-emerald-50/95 text-emerald-700",
    });
  }

  if (searchable.includes("spicy") || searchable.includes("hot") || searchable.includes("حار")) {
    badges.push({
      label: isRtl ? "حار" : "Spicy",
      icon: <Flame size={13} />,
      className: "border-red-200/80 bg-red-50/95 text-red-700",
    });
  }

  return badges;
}
