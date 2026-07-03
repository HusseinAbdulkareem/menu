"use client";

import Image from "next/image";
import { useState } from "react";
import type { ReactNode } from "react";
import {
  ChefHat,
  Flame,
  Leaf,
  ShoppingBag,
  Sparkles,
  XCircle,
} from "lucide-react";
import type { MenuLang, PublicProduct } from "@/client/types/menu";
import { getProductGradient } from "@/client/lib/gradient";
import { IMAGE_BLUR_DATA_URL } from "@/client/lib/image";
import {
  formatMoney,
  getProductExtras,
  getProductSizes,
  parseMoney,
} from "./productDisplay";

interface ProductCardProps {
  product: PublicProduct;
  currency: string;
  lang: MenuLang;
  primaryColor: string;
  featured?: boolean;
  className?: string;
}

const copy = {
  ar: { sizesTitle: "الأحجام والأسعار", extrasTitle: "الإضافات المتوفرة" },
  en: { sizesTitle: "Sizes & Prices", extrasTitle: "Available Extras" },
};

export function ProductCard({
  product,
  currency,
  lang,
  primaryColor,
  featured = false,
  className = "",
}: ProductCardProps) {
  const isRtl = lang === "ar";
  const t = copy[lang];
  const name = isRtl ? product.nameAr : product.nameEn;
  const description = isRtl ? product.descriptionAr : product.descriptionEn;
  const gradient = getProductGradient(product.id);
  const badges = getProductBadges(product, isRtl);
  const sizes = getProductSizes(product);
  const extras = getProductExtras(product);
  const productPrice = parseMoney(product.price);
  const hasSizes = sizes.length > 0;

  return (
    <article
      className={`group flex h-full w-full flex-col overflow-hidden rounded-xl border border-slate-100 bg-white text-start shadow-sm transition-colors duration-150 hover:border-[#C9B28A]/55 ${
        featured ? "md:grid md:grid-rows-[minmax(0,1fr)_auto]" : ""
      } ${className}`}
    >
      <div
        className={`relative overflow-hidden bg-slate-100 ${
          featured ? "aspect-[16/9] md:aspect-auto md:min-h-[280px]" : "aspect-[4/3]"
        }`}
      >
        <ProductImage product={product} name={name} gradient={gradient} />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/24 via-transparent to-white/5" />
        {badges.length > 0 && (
          <div className="absolute inset-x-2 top-2 flex flex-wrap gap-1.5 sm:inset-x-3 sm:top-3">
            {badges.map((badge) => (
              <span
                key={badge.label}
                className={`inline-flex max-w-full items-center gap-1 rounded-full border px-2 py-1 text-[9px] font-black shadow-sm backdrop-blur-xl sm:text-[10px] ${badge.className}`}
              >
                {badge.icon}
                <span className="truncate">{badge.label}</span>
              </span>
            ))}
          </div>
        )}
      </div>

      <div className={`flex flex-1 flex-col gap-3 p-4 ${featured ? "sm:p-5" : ""}`}>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
          <h3
            className={`font-black leading-tight tracking-tight text-[#171B18] ${
              featured ? "text-xl sm:text-2xl" : "text-sm sm:text-base"
            }`}
          >
            {name}
          </h3>
          {description && (
            <p
              className={`mt-2 font-semibold leading-5 text-slate-500 ${
                featured ? "line-clamp-2 text-sm sm:leading-6" : "line-clamp-2 text-xs"
              }`}
            >
              {description}
            </p>
          )}
          </div>
          {!hasSizes && (
            <p
              className={`shrink-0 whitespace-nowrap font-black leading-none ${
                featured ? "text-base" : "text-xs sm:text-sm"
              }`}
              dir="ltr"
              style={{ color: primaryColor }}
            >
              {formatMoney(productPrice, currency)}
            </p>
          )}
        </div>

        {hasSizes ? (
          <div className="mt-auto border-t border-slate-100 pt-3">
            <h4 className="mb-2 text-[10px] font-black uppercase tracking-wide text-slate-400 sm:text-[11px]">
              {t.sizesTitle}
            </h4>
            <div className="space-y-1.5">
              {sizes.map((size) => (
                <div
                  key={size.id}
                  className="flex items-baseline justify-between gap-3 text-xs sm:text-sm"
                >
                  <span className="min-w-0 truncate font-bold text-[#13201D]">
                    {isRtl ? size.nameAr : size.nameEn}
                  </span>
                  <span
                    className="shrink-0 font-black"
                    dir="ltr"
                    style={{ color: primaryColor }}
                  >
                    {formatMoney(size.price, currency)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {extras.length > 0 && (
          <div className="border-t border-slate-100 pt-3">
            <h4 className="mb-2 text-[10px] font-black uppercase tracking-wide text-[#7A5A00] sm:text-[11px]">
              {t.extrasTitle}
            </h4>
            <div className="space-y-1.5">
              {extras.map((extra) => (
                <div
                  key={extra.id}
                  className="flex items-baseline justify-between gap-3 text-xs sm:text-sm"
                >
                  <span className="min-w-0 truncate font-bold text-[#3B2E07]">
                    {isRtl ? extra.nameAr : extra.nameEn}
                  </span>
                  <span
                    className="shrink-0 font-black text-[#7A5A00]"
                    dir="ltr"
                  >
                    +{formatMoney(extra.price, currency)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

// Mirrors ProductCard's structure (aspect ratio, padding) so swapping this
// for the real card never shifts layout once data arrives.
export function ProductCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex w-full flex-col overflow-hidden rounded-[1.45rem] border border-white bg-white shadow-sm sm:rounded-[1.65rem]"
    >
      <div className="aspect-[4/3] animate-pulse bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200" />
      <div className="flex flex-col gap-3 p-3 sm:p-4 xl:p-5">
        <div className="space-y-2.5">
          <div className="h-5 w-4/5 animate-pulse rounded-full bg-slate-200 sm:h-6" />
          <div className="h-4 w-full animate-pulse rounded-full bg-slate-100" />
          <div className="h-4 w-2/3 animate-pulse rounded-full bg-slate-100" />
        </div>
        <div className="border-t border-slate-100 pt-3">
          <div className="h-5 w-20 animate-pulse rounded-full bg-slate-200 sm:h-6 sm:w-24" />
        </div>
      </div>
    </div>
  );
}

function ProductImage({
  product,
  name,
  gradient,
}: {
  product: PublicProduct;
  name: string;
  gradient: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  if (product.image && !hasError) {
    return (
      <>
        {!loaded && (
          <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200" />
        )}
        <Image
          src={product.image}
          alt={name}
          fill
          unoptimized
          loading="lazy"
          placeholder="blur"
          blurDataURL={IMAGE_BLUR_DATA_URL}
          sizes="(min-width: 1200px) 25vw, (min-width: 768px) 25vw, 50vw"
          onLoad={() => setLoaded(true)}
          onError={() => setHasError(true)}
          className={`object-cover transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"} ${product.isAvailable ? "" : "grayscale"}`}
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
      <div className="relative grid h-16 w-16 place-items-center rounded-3xl border border-white/40 bg-white/18 text-white shadow-sm backdrop-blur-xl">
        <ShoppingBag size={32} />
      </div>
    </div>
  );
}

function getProductBadges(product: PublicProduct, isRtl: boolean) {
  const searchable =
    `${product.nameAr} ${product.nameEn} ${product.descriptionAr ?? ""} ${product.descriptionEn ?? ""}`.toLowerCase();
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

  if (
    searchable.includes("vegetarian") ||
    searchable.includes("vegan") ||
    searchable.includes("نباتي")
  ) {
    badges.push({
      label: isRtl ? "نباتي" : "Vegetarian",
      icon: <Leaf size={13} />,
      className: "border-emerald-200/80 bg-emerald-50/95 text-emerald-700",
    });
  }

  if (
    searchable.includes("spicy") ||
    searchable.includes("hot") ||
    searchable.includes("حار")
  ) {
    badges.push({
      label: isRtl ? "حار" : "Spicy",
      icon: <Flame size={13} />,
      className: "border-red-200/80 bg-red-50/95 text-red-700",
    });
  }

  return badges;
}
