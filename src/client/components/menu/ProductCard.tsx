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
import { useMenuTheme } from "@/client/themes/useMenuTheme";
import type { MenuTheme } from "@/client/themes/types";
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
  const theme = useMenuTheme();
  const isRtl = lang === "ar";
  const t = copy[lang];
  const name = isRtl ? product.nameAr : product.nameEn;
  const description = isRtl ? product.descriptionAr : product.descriptionEn;
  const gradient = getProductGradient(product.id);
  const badges = getProductBadges(product, isRtl, theme.productCard.badges);
  const sizes = getProductSizes(product);
  const extras = getProductExtras(product);
  const productPrice = parseMoney(product.price);
  const hasSizes = sizes.length > 0;
  const card = theme.productCard;

  return (
    <article
      className={`${card.containerClassName} ${
        featured ? card.containerFeaturedClassName : ""
      } ${className}`}
    >
      <div
        className={`${card.imageWrapperBaseClassName} ${
          featured ? card.imageWrapperFeaturedClassName : card.imageWrapperDefaultClassName
        }`}
      >
        <ProductImage product={product} name={name} gradient={gradient} theme={theme} />
        <div className={card.imageOverlayClassName} />
        {badges.length > 0 && (
          <div className={card.badgesWrapperClassName}>
            {badges.map((badge) => (
              <span
                key={badge.label}
                className={`${card.badges.baseClassName} ${badge.className}`}
              >
                {badge.icon}
                <span className="truncate">{badge.label}</span>
              </span>
            ))}
          </div>
        )}
      </div>

      <div
        className={`${card.contentWrapperClassName} ${
          featured ? card.contentWrapperFeaturedClassName : ""
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
          <h3
            className={`${card.titleClassName} ${
              featured ? card.titleFeaturedClassName : card.titleDefaultClassName
            }`}
          >
            {name}
          </h3>
          {description && (
            <p
              className={`${card.descriptionClassName} ${
                featured
                  ? card.descriptionFeaturedClassName
                  : card.descriptionDefaultClassName
              }`}
            >
              {description}
            </p>
          )}
          </div>
          {!hasSizes && (
            <p
              className={`${card.priceClassName} ${
                featured ? card.priceFeaturedClassName : card.priceDefaultClassName
              }`}
              dir="ltr"
              style={{ color: primaryColor }}
            >
              {formatMoney(productPrice, currency)}
            </p>
          )}
        </div>

        {hasSizes ? (
          <div className={card.sizesWrapperClassName}>
            <h4 className={card.sizesLabelClassName}>{t.sizesTitle}</h4>
            <div className="space-y-1.5">
              {sizes.map((size) => (
                <div
                  key={size.id}
                  className="flex items-baseline justify-between gap-3 text-xs sm:text-sm"
                >
                  <span className={card.sizeRowNameClassName}>
                    {isRtl ? size.nameAr : size.nameEn}
                  </span>
                  <span
                    className={card.sizeRowPriceClassName}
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
          <div className={card.extrasWrapperClassName}>
            <h4 className={card.extrasLabelClassName}>{t.extrasTitle}</h4>
            <div className="space-y-1.5">
              {extras.map((extra) => (
                <div
                  key={extra.id}
                  className="flex items-baseline justify-between gap-3 text-xs sm:text-sm"
                >
                  <span className={card.extraRowNameClassName}>
                    {isRtl ? extra.nameAr : extra.nameEn}
                  </span>
                  <span className={card.extraRowPriceClassName} dir="ltr">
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
  theme,
}: {
  product: PublicProduct;
  name: string;
  gradient: string;
  theme: MenuTheme;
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
      className={`${theme.productCard.imageFallbackWrapperClassName} ${gradient}`}
      aria-hidden="true"
    >
      <div className={theme.productCard.imageFallbackOverlayClassName} />
      <div className={theme.productCard.imageFallbackIconChipClassName}>
        <ShoppingBag size={32} />
      </div>
    </div>
  );
}

function getProductBadges(
  product: PublicProduct,
  isRtl: boolean,
  badgeTheme: MenuTheme["productCard"]["badges"],
) {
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
      className: badgeTheme.unavailableClassName,
    });
  }

  if (product.isFeatured) {
    badges.push({
      label: isRtl ? "توصية الشيف" : "Chef Recommendation",
      icon: <ChefHat size={13} />,
      className: badgeTheme.chefClassName,
    });
  }

  if (searchable.includes("new") || searchable.includes("جديد")) {
    badges.push({
      label: isRtl ? "جديد" : "New",
      icon: <Sparkles size={13} />,
      className: badgeTheme.newClassName,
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
      className: badgeTheme.vegetarianClassName,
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
      className: badgeTheme.spicyClassName,
    });
  }

  return badges;
}
