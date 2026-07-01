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
      <div className="flex h-full flex-col">
        <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
          <ProductImage
            product={product}
            name={name}
            gradient={gradient}
            className="transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/28 via-transparent to-white/5" />
          {badges.length > 0 && (
            <div className="absolute inset-x-2 top-2 flex flex-wrap gap-1.5 sm:inset-x-3 sm:top-3 md:inset-x-4 md:top-4 md:gap-2">
              {badges.slice(0, 2).map((badge) => (
                <span
                  key={badge.label}
                  className={`inline-flex max-w-full items-center gap-1 rounded-full border px-2 py-1 text-[9px] font-black shadow-[0_12px_26px_rgba(15,23,42,0.16)] backdrop-blur-xl sm:text-[10px] md:gap-1.5 md:px-3 md:py-1.5 md:text-[11px] ${badge.className}`}
                >
                  {badge.icon}
                  <span className="truncate">{badge.label}</span>
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col p-3 sm:p-4 md:p-5">
          <div className="min-h-[82px] md:min-h-[92px]">
            <h3 className="line-clamp-2 text-base font-black leading-tight tracking-tight text-[#13201D] sm:text-lg md:text-2xl">
              {name}
            </h3>

            {description && (
              <p className="mt-2 line-clamp-2 text-xs font-semibold leading-5 text-slate-500 sm:text-sm md:mt-3 md:leading-6">
                {description}
              </p>
            )}
          </div>

          <div className="mt-auto flex items-center justify-between gap-2 border-t border-slate-100 pt-3 md:items-end md:gap-4 md:pt-5">
            <p className="shrink-0 text-base font-black leading-none sm:text-lg md:text-2xl" dir="ltr" style={{ color: primaryColor }}>
              {formattedPrice}
            </p>
            <span className="inline-flex h-9 min-w-9 items-center justify-center gap-2 rounded-full bg-[#0A4F39] px-2.5 text-xs font-black text-white shadow-[0_14px_30px_rgba(10,79,57,0.22)] transition group-hover:bg-[#083D2E] sm:h-10 sm:min-w-10 md:h-11 md:px-4">
              <Plus size={15} />
              <span className="sr-only md:not-sr-only">{addToCartLabel}</span>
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
