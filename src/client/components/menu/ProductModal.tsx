"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Modal } from "antd";
import {
  ChefHat,
  CheckCircle2,
  Flame,
  Leaf,
  ShoppingBag,
  Sparkles,
  X,
  XCircle,
} from "lucide-react";
import type { MenuLang, PublicProduct, SelectedProduct } from "@/client/types/menu";
import { getProductGradient } from "@/client/lib/gradient";
import { IMAGE_BLUR_DATA_URL } from "@/client/lib/image";
import {
  formatMoney,
  getBasePrice,
  getProductExtras,
  getProductSizes,
} from "./productDisplay";

interface ProductModalProps {
  selected: SelectedProduct | null;
  currency: string;
  lang: MenuLang;
  primaryColor: string;
  onClose: () => void;
}

const copy = {
  ar: {
    basePrice: "السعر",
    details: "تفاصيل الطبق",
    sizesTitle: "الأحجام والأسعار",
    extrasTitle: "الإضافات المتوفرة",
    unavailable: "غير متاح",
    available: "متاح الآن",
  },
  en: {
    basePrice: "Price",
    details: "Dish details",
    sizesTitle: "Sizes & Prices",
    extrasTitle: "Available Extras",
    unavailable: "Unavailable",
    available: "Available now",
  },
};

export function ProductModal({
  selected,
  currency,
  lang,
  primaryColor,
  onClose,
}: ProductModalProps) {
  const isRtl = lang === "ar";
  const t = copy[lang];
  const product: PublicProduct | null = selected?.product ?? null;
  const headingRef = useRef<HTMLHeadingElement>(null);
  // Skeleton covers the modal's own open transition (a real, measured
  // lifecycle event via antd's afterOpenChange) rather than a fake delay —
  // content is already loaded, this just avoids text popping in mid-motion.
  const [contentReady, setContentReady] = useState(false);

  useEffect(() => {
    if (!product) setContentReady(false);
  }, [product]);

  const primaryName = product ? (isRtl ? product.nameAr : product.nameEn) : "";
  const altName = product ? (isRtl ? product.nameEn : product.nameAr) : "";
  const description = product
    ? isRtl
      ? product.descriptionAr
      : product.descriptionEn
    : null;
  const categoryName = product
    ? isRtl
      ? selected?.categoryNameAr
      : selected?.categoryNameEn
    : null;
  const gradient = product ? getProductGradient(product.id) : "";
  const productBadges = product ? getProductBadges(product, isRtl) : [];
  const basePrice = product ? getBasePrice(product) : 0;
  const displayPrice = formatMoney(basePrice, currency);
  const sizes = product ? getProductSizes(product) : [];
  const extras = product ? getProductExtras(product) : [];

  return (
    <Modal
      open={!!product}
      onCancel={onClose}
      afterOpenChange={(open) => {
        if (open) {
          setContentReady(true);
          window.setTimeout(() => headingRef.current?.focus(), 80);
        } else {
          setContentReady(false);
        }
      }}
      footer={null}
      centered
      width={940}
      closeIcon={
        <span className="grid h-11 w-11 place-items-center rounded-full border border-white/70 bg-white/92 text-slate-700 shadow-sm backdrop-blur-xl transition-colors duration-150 hover:bg-white hover:text-[#0A4F39]">
          <X size={18} />
        </span>
      }
      styles={{
        body: { padding: 0 },
        mask: {
          backdropFilter: "blur(10px)",
          background: "rgba(15,15,16,0.62)",
        },
      }}
      className="overflow-hidden rounded-[34px]"
      rootClassName="premium-product-modal"
    >
      {product && !contentReady && <ProductModalSkeleton />}
      {product && contentReady && (
        <div
          dir={isRtl ? "rtl" : "ltr"}
          className="max-h-[90vh] overflow-y-auto bg-[#F7F9FC]"
        >
          <div className="p-3 sm:p-5">
            <div className="relative overflow-hidden rounded-[2rem] bg-slate-100 shadow-lg">
              <ProductHeroImage
                product={product}
                name={primaryName}
                gradient={gradient}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/76 via-slate-950/24 to-white/8" />
              <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-3 sm:inset-x-6 sm:top-6">
                <div className="flex flex-wrap gap-2">
                  {categoryName && (
                    <span className="max-w-[72vw] truncate rounded-full border border-white/24 bg-white/18 px-4 py-2 text-xs font-black text-white shadow-sm backdrop-blur-xl sm:max-w-none">
                      {categoryName}
                    </span>
                  )}
                  {productBadges.slice(0, 2).map((badge) => (
                    <span
                      key={badge.label}
                      className={`inline-flex max-w-[72vw] items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-black shadow-sm backdrop-blur-xl sm:max-w-none ${badge.className}`}
                    >
                      {badge.icon}
                      <span className="truncate">{badge.label}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div className="min-w-0">
                    <h2
                      ref={headingRef}
                      tabIndex={-1}
                      className="max-w-2xl text-3xl font-black leading-tight tracking-tight text-white outline-none sm:text-5xl"
                    >
                      {primaryName}
                    </h2>
                    {altName && altName !== primaryName && (
                      <p
                        className="mt-2 text-sm font-black tracking-[0.18em] text-[#E8C36A]/90 sm:text-base"
                        dir={isRtl ? "ltr" : "rtl"}
                      >
                        {altName}
                      </p>
                    )}
                  </div>

                  <div className="w-fit rounded-3xl border border-white/24 bg-white/92 px-5 py-3 shadow-sm backdrop-blur-xl">
                    <p className="text-[11px] font-black uppercase tracking-[0.22em] text-slate-400">
                      {t.basePrice}
                    </p>
                    <p
                      className="mt-1 text-2xl font-black leading-none sm:text-3xl"
                      dir="ltr"
                      style={{ color: primaryColor }}
                    >
                      {displayPrice}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6 p-5 pt-2 sm:p-7 sm:pt-2">
            <section className="rounded-[2rem] border border-white bg-white/92 p-5 shadow-sm backdrop-blur-xl sm:p-6">
              <div className="mb-5 flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-black ${
                    product.isAvailable
                      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                      : "border-slate-200 bg-slate-100 text-slate-500"
                  }`}
                >
                  {product.isAvailable ? (
                    <CheckCircle2 size={14} />
                  ) : (
                    <XCircle size={14} />
                  )}
                  {product.isAvailable ? t.available : t.unavailable}
                </span>

                <span className="inline-flex items-center gap-2 rounded-full border border-[#0A4F39]/10 bg-[#0A4F39]/5 px-4 py-2 text-xs font-black text-[#0A4F39]">
                  <ChefHat size={14} />
                  {t.details}
                </span>

                {productBadges.slice(2).map((badge) => (
                  <span
                    key={badge.label}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-black ${badge.className}`}
                  >
                    {badge.icon}
                    {badge.label}
                  </span>
                ))}
              </div>

              {description && (
                <p className="max-w-3xl text-base font-semibold leading-8 text-slate-600 sm:text-lg sm:leading-9">
                  {description}
                </p>
              )}
            </section>

            {sizes.length > 0 && (
              <section
                aria-labelledby="sizes-heading"
                className="rounded-[2rem] border border-white bg-white/92 p-5 shadow-sm backdrop-blur-xl sm:p-6"
              >
                <div className="mb-4 flex items-center gap-3 border-b border-slate-100 pb-4">
                  <span className="h-2 w-12 shrink-0 rounded-full bg-[#FFD85C]" />
                  <h3
                    id="sizes-heading"
                    className="text-xl font-black tracking-tight text-[#083D2E] sm:text-2xl"
                  >
                    {t.sizesTitle}
                  </h3>
                </div>
                <div className="grid gap-3">
                  {sizes.map((size) => (
                    <div
                      key={size.id}
                      className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4"
                    >
                      <span className="min-w-0 truncate text-base font-black text-[#13201D]">
                        {isRtl ? size.nameAr : size.nameEn}
                      </span>
                      <span
                        className="shrink-0 rounded-full bg-[#EEF3FB] px-3 py-1.5 text-sm font-black text-[#0A4F39]"
                        dir="ltr"
                      >
                        {formatMoney(size.finalPrice, currency)}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {extras.length > 0 && (
              <section
                aria-labelledby="extras-heading"
                className="rounded-[2rem] border border-[#F3D98B]/80 bg-[#FFFCF2] p-5 shadow-sm sm:p-6"
              >
                <div className="mb-4 flex items-center gap-3 border-b border-[#F3D98B]/70 pb-4">
                  <span className="h-2 w-12 shrink-0 rounded-full bg-[#D7B65A]" />
                  <h3
                    id="extras-heading"
                    className="text-xl font-black tracking-tight text-[#7A5A00] sm:text-2xl"
                  >
                    {t.extrasTitle}
                  </h3>
                </div>
                <div className="grid gap-3">
                  {extras.map((extra) => (
                    <div
                      key={extra.id}
                      className="flex items-center justify-between gap-4 rounded-2xl border border-[#F3D98B] bg-white p-4"
                    >
                      <span className="min-w-0 truncate text-base font-black text-[#3B2E07]">
                        {isRtl ? extra.nameAr : extra.nameEn}
                      </span>
                      <span
                        className="shrink-0 rounded-full bg-[#FFF4CC] px-3 py-1.5 text-sm font-black text-[#7A5A00]"
                        dir="ltr"
                      >
                        {formatMoney(extra.price, currency)}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}

function ProductHeroImage({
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

  return (
    <div className="relative aspect-[16/11] min-h-[300px] w-full overflow-hidden sm:aspect-[16/9] sm:min-h-[420px]">
      {product.image && !hasError ? (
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
            sizes="(min-width: 1024px) 940px, 100vw"
            onLoad={() => setLoaded(true)}
            onError={() => setHasError(true)}
            className={`object-cover transition-opacity duration-700 ${
              loaded ? "opacity-100" : "opacity-0"
            } ${product.isAvailable ? "" : "grayscale"}`}
          />
        </>
      ) : (
        <div
          className={`relative flex h-full w-full items-center justify-center bg-gradient-to-br ${gradient}`}
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.42),transparent_52%)]" />
          <div className="relative grid h-24 w-24 place-items-center rounded-[2rem] border border-white/40 bg-white/18 text-white shadow-sm backdrop-blur-xl">
            <ShoppingBag size={48} />
          </div>
        </div>
      )}
    </div>
  );
}

// Mirrors the modal's real sections (hero image, name/price, description,
// sizes, extras) at roughly the same proportions.
function ProductModalSkeleton() {
  return (
    <div aria-hidden="true" className="max-h-[90vh] overflow-y-auto bg-[#F7F9FC]">
      <div className="p-3 sm:p-5">
        <div className="relative aspect-[16/11] min-h-[300px] w-full overflow-hidden rounded-[2rem] bg-gradient-to-br from-slate-200 via-slate-100 to-slate-300 sm:aspect-[16/9] sm:min-h-[420px]">
          <div className="absolute inset-x-4 top-4 flex gap-2 sm:inset-x-6 sm:top-6">
            <div className="h-8 w-24 animate-pulse rounded-full bg-white/24" />
          </div>
          <div className="absolute bottom-0 left-0 right-0 flex flex-col gap-4 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-7">
            <div className="min-w-0 flex-1 space-y-3">
              <div className="h-9 w-2/3 max-w-md animate-pulse rounded-2xl bg-white/28 sm:h-12" />
              <div className="h-4 w-1/3 max-w-xs animate-pulse rounded-full bg-white/18" />
            </div>
            <div className="h-16 w-40 shrink-0 animate-pulse rounded-3xl bg-white/32" />
          </div>
        </div>
      </div>

      <div className="space-y-6 p-5 pt-2 sm:p-7 sm:pt-2">
        <section className="rounded-[2rem] border border-white bg-white/92 p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex flex-wrap gap-2">
            <div className="h-8 w-28 animate-pulse rounded-full bg-slate-100" />
            <div className="h-8 w-24 animate-pulse rounded-full bg-slate-100" />
          </div>
          <div className="max-w-3xl space-y-2.5">
            <div className="h-4 w-full animate-pulse rounded-full bg-slate-100" />
            <div className="h-4 w-5/6 animate-pulse rounded-full bg-slate-100" />
            <div className="h-4 w-2/3 animate-pulse rounded-full bg-slate-100" />
          </div>
        </section>

        <section className="rounded-[2rem] border border-white bg-white/92 p-5 shadow-sm sm:p-6">
          <div className="mb-4 flex items-center gap-3 border-b border-slate-100 pb-4">
            <div className="h-2 w-12 animate-pulse rounded-full bg-slate-200" />
            <div className="h-6 w-40 animate-pulse rounded-full bg-slate-200" />
          </div>
          <div className="grid gap-3">
            {[1, 2, 3].map((row) => (
              <div
                key={row}
                className="flex items-center justify-between gap-4 rounded-2xl border border-slate-100 p-4"
              >
                <div className="h-4 w-2/5 animate-pulse rounded-full bg-slate-200" />
                <div className="h-6 w-16 shrink-0 animate-pulse rounded-full bg-slate-100" />
              </div>
            ))}
          </div>
        </section>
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
