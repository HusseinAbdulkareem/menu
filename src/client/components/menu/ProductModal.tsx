"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Modal } from "antd";
import {
  Check,
  CheckCircle2,
  ChefHat,
  Flame,
  Leaf,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  X,
  XCircle,
} from "lucide-react";
import type {
  MenuLang,
  ProductCustomizationResult,
  PublicProductExtraGroup,
  PublicProductExtraValue,
  PublicProduct,
  PublicProductOptionGroup,
  PublicProductOptionValue,
  SelectedProduct,
} from "@/client/types/menu";
import { getProductGradient } from "@/client/lib/gradient";
import { IMAGE_BLUR_DATA_URL } from "@/client/lib/image";
import {
  formatMoney,
  getExtraMaxSelections,
  getExtraPrice,
  getMaxSelections,
  getMinSelections,
  getOptionPrice,
  isMultipleGroup,
  isRequiredGroup,
  useProductCustomization,
} from "./customization/useProductCustomization";

interface ProductModalProps {
  selected: SelectedProduct | null;
  currency: string;
  lang: MenuLang;
  primaryColor: string;
  onClose: () => void;
  onConfirm: (result: ProductCustomizationResult) => void;
}

const copy = {
  ar: {
    addToCart: "أضف للسلة",
    basePrice: "السعر الأساسي",
    chooseOptions: "خصص طلبك",
    clear: "تخطي",
    completeRequired: "أكمل الخيارات المطلوبة للمتابعة",
    details: "تفاصيل الطبق",
    extras: "الإضافات",
    extrasHint: "اختر الإضافات التي تريدها مع الطبق.",
    extrasTotal: "الإضافات المختارة",
    max: "الحد الأقصى",
    min: "الحد الأدنى",
    optional: "اختياري",
    optionsTotal: "إضافات الخيارات",
    required: "مطلوب",
    selected: "مختار",
    total: "المجموع",
    unavailable: "غير متاح",
    available: "متاح الآن",
  },
  en: {
    addToCart: "Add to Cart",
    basePrice: "Base price",
    chooseOptions: "Customize your order",
    clear: "Clear",
    completeRequired: "Complete required options to continue",
    details: "Dish details",
    extras: "Extras",
    extrasHint: "Choose any extras you want with this dish.",
    extrasTotal: "Selected extras",
    max: "Max",
    min: "Min",
    optional: "Optional",
    optionsTotal: "Selected options",
    required: "Required",
    selected: "Selected",
    total: "Total",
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
  onConfirm,
}: ProductModalProps) {
  const isRtl = lang === "ar";
  const t = copy[lang];
  const product: PublicProduct | null = selected?.product ?? null;
  const customization = useProductCustomization(product);
  const { reset } = customization;
  const headingRef = useRef<HTMLHeadingElement>(null);
  // Skeleton covers the modal's own open transition (a real, measured
  // lifecycle event via antd's afterOpenChange) rather than a fake delay —
  // content is already loaded, this just avoids text popping in mid-motion.
  const [contentReady, setContentReady] = useState(false);

  useEffect(() => {
    reset(product);
    if (!product) setContentReady(false);
  }, [product, reset]);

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
  const displayPrice = formatMoney(customization.basePrice, currency);

  const handleConfirm = () => {
    const result = customization.getResult();
    if (!result) return;
    onConfirm(result);
    onClose();
  };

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

            <section
              aria-labelledby="customization-heading"
              className="space-y-4"
            >
              <div className="flex items-end justify-between gap-4 border-b border-slate-200/80 pb-4">
                <div>
                  <span className="mb-3 block h-2 w-12 rounded-full bg-[#FFD85C]" />
                  <h3
                    id="customization-heading"
                    className="text-2xl font-black tracking-tight text-[#083D2E] sm:text-3xl"
                  >
                    {t.chooseOptions}
                  </h3>
                  {!customization.isValid && (
                    <p
                      role="alert"
                      className="mt-1 text-sm font-bold text-amber-700"
                    >
                      {t.completeRequired}
                    </p>
                  )}
                </div>
              </div>

              {customization.groups.map((group) => {
                const groupValidation = customization.validation.find(
                  (item) => item.groupId === group.id,
                );

                return (
                  <OptionGroupCard
                    key={group.id}
                    group={group}
                    currency={currency}
                    lang={lang}
                    selections={customization.selections[group.id] ?? []}
                    isValid={groupValidation?.isValid ?? true}
                    onToggle={customization.toggleValue}
                    onClear={customization.clearGroup}
                  />
                );
              })}

              {customization.extraGroups.length > 0 && (
                <div className="pt-2">
                  <div className="mb-4 overflow-hidden rounded-[2rem] border border-[#D7B65A]/40 bg-[#FFF9E8] p-5">
                    <div className="flex items-start gap-3">
                      <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[#D7B65A]" />
                      <div>
                        <h4 className="text-2xl font-black tracking-tight text-[#7A5A00]">
                          {t.extras}
                        </h4>
                        <p className="mt-1 text-sm font-bold leading-6 text-[#8A6B1F]/80">
                          {t.extrasHint}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {customization.extraGroups.map((group) => {
                      const groupValidation =
                        customization.extraValidation.find(
                          (item) => item.groupId === group.id,
                        );

                      return (
                        <ExtraGroupCard
                          key={group.id}
                          group={group}
                          currency={currency}
                          lang={lang}
                          selections={
                            customization.extraSelections[group.id] ?? []
                          }
                          isValid={groupValidation?.isValid ?? true}
                          onToggle={customization.toggleExtraValue}
                          onClear={customization.clearExtraGroup}
                        />
                      );
                    })}
                  </div>
                </div>
              )}
            </section>

            <div className="sticky bottom-0 -mx-5 -mb-5 border-t border-slate-200/80 bg-white/92 p-5 shadow-sm backdrop-blur-xl sm:-mx-7 sm:-mb-7 sm:p-7">
              <div className="mb-5 grid gap-3 rounded-[1.6rem] border border-slate-100 bg-[#F8FAFC] p-4 text-sm font-bold text-slate-600 shadow-inner">
                <PriceRow
                  label={t.basePrice}
                  value={formatMoney(customization.basePrice, currency)}
                />
                <PriceRow
                  label={t.optionsTotal}
                  value={formatMoney(customization.optionsTotal, currency)}
                />
                <PriceRow
                  label={t.extrasTotal}
                  value={formatMoney(customization.extrasTotal, currency)}
                />
                <div className="h-px bg-slate-200" />
                <PriceRow
                  label={t.total}
                  value={formatMoney(customization.total, currency)}
                  strong
                />
              </div>

              <button
                type="button"
                onClick={handleConfirm}
                disabled={!customization.isValid || !product.isAvailable}
                aria-label={t.addToCart}
                className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-[#0A4F39] px-6 text-base font-black text-white shadow-sm transition-colors duration-150 hover:bg-[#083D2E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4F39] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 disabled:shadow-none"
              >
                <ShoppingBag size={19} />
                {t.addToCart}
              </button>
            </div>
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
// option groups, extras, sticky footer) at roughly the same proportions.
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

        <section className="space-y-4">
          <div className="border-b border-slate-200/80 pb-4">
            <div className="mb-3 h-2 w-12 animate-pulse rounded-full bg-slate-200" />
            <div className="h-7 w-56 animate-pulse rounded-full bg-slate-200" />
          </div>

          {[1, 2].map((group) => (
            <fieldset
              key={group}
              className="rounded-[2rem] border border-white bg-white/92 p-4 shadow-sm sm:p-5"
            >
              <div className="mb-4 flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div className="h-5 w-32 animate-pulse rounded-full bg-slate-200" />
                <div className="h-6 w-20 animate-pulse rounded-full bg-slate-100" />
              </div>
              <div className="grid gap-3">
                {[1, 2, 3].map((row) => (
                  <div
                    key={row}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-slate-100 p-4"
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <div className="h-7 w-7 shrink-0 animate-pulse rounded-lg bg-slate-100" />
                      <div className="h-4 w-2/5 animate-pulse rounded-full bg-slate-200" />
                    </div>
                    <div className="h-6 w-14 shrink-0 animate-pulse rounded-full bg-slate-100" />
                  </div>
                ))}
              </div>
            </fieldset>
          ))}

          <div className="pt-2">
            <div className="mb-4 h-20 animate-pulse rounded-[2rem] bg-[#FFF9E8]" />
            <fieldset className="rounded-[2rem] border border-[#F3D98B]/80 bg-[#FFFCF2] p-4 shadow-sm sm:p-5">
              <div className="mb-4 flex items-center justify-between gap-3 border-b border-[#F3D98B]/70 pb-4">
                <div className="h-5 w-28 animate-pulse rounded-full bg-[#F3D98B]/70" />
                <div className="h-6 w-20 animate-pulse rounded-full bg-[#F3D98B]/50" />
              </div>
              <div className="grid gap-3">
                {[1, 2].map((row) => (
                  <div
                    key={row}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-[#F3D98B] p-4"
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <div className="h-7 w-7 shrink-0 animate-pulse rounded-lg bg-[#F3D98B]/50" />
                      <div className="h-4 w-1/3 animate-pulse rounded-full bg-[#F3D98B]/70" />
                    </div>
                    <div className="h-6 w-14 shrink-0 animate-pulse rounded-full bg-[#F3D98B]/50" />
                  </div>
                ))}
              </div>
            </fieldset>
          </div>
        </section>

        <div className="-mx-5 -mb-5 border-t border-slate-200/80 bg-white/92 p-5 sm:-mx-7 sm:-mb-7 sm:p-7">
          <div className="mb-5 space-y-3 rounded-[1.6rem] border border-slate-100 bg-[#F8FAFC] p-4">
            {[1, 2, 3, 4].map((row) => (
              <div key={row} className="flex items-center justify-between gap-4">
                <div className="h-3.5 w-24 animate-pulse rounded-full bg-slate-200" />
                <div className="h-3.5 w-16 animate-pulse rounded-full bg-slate-200" />
              </div>
            ))}
          </div>
          <div className="h-14 w-full animate-pulse rounded-2xl bg-slate-200" />
        </div>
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

function ExtraGroupCard({
  group,
  currency,
  lang,
  selections,
  isValid,
  onToggle,
  onClear,
}: {
  group: PublicProductExtraGroup;
  currency: string;
  lang: MenuLang;
  selections: string[];
  isValid: boolean;
  onToggle: (
    group: PublicProductExtraGroup,
    value: PublicProductExtraValue,
  ) => void;
  onClear: (groupId: string) => void;
}) {
  const isRtl = lang === "ar";
  const t = copy[lang];
  const groupName = isRtl ? group.nameAr : group.nameEn;
  const minSelections = getMinSelections(group);
  const maxSelections = getExtraMaxSelections(group);
  const required = isRequiredGroup(group);
  const maxReached =
    maxSelections !== null && selections.length >= maxSelections;

  return (
    <fieldset
      className={`rounded-[2rem] border p-4 shadow-sm transition-colors duration-150 sm:p-5 ${
        isValid
          ? "border-[#F3D98B]/80 bg-[#FFFCF2]"
          : "border-amber-400 bg-[#FFF7E0] ring-2 ring-amber-200/70"
      }`}
    >
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-[#F3D98B]/70 pb-4">
        <legend className="text-xl font-black tracking-tight text-[#7A5A00]">
          {groupName}
        </legend>
        <div className="flex flex-wrap gap-2 text-[11px] font-black">
          {!required && selections.length > 0 && (
            <button
              type="button"
              onClick={() => onClear(group.id)}
              className="rounded-full bg-white px-3 py-1.5 text-[#7A5A00] ring-1 ring-[#D7B65A]/50 transition-colors duration-150 hover:bg-[#7A5A00] hover:text-white"
            >
              {t.clear}
            </button>
          )}
          <span
            className={`rounded-full px-3 py-1.5 ${
              required
                ? "bg-[#7A5A00] text-white"
                : "bg-white text-[#7A5A00] ring-1 ring-[#D7B65A]/40"
            }`}
          >
            {required ? t.required : t.optional}
          </span>
          <span className="rounded-full bg-white px-3 py-1.5 text-[#7A5A00] ring-1 ring-[#D7B65A]/40">
            {t.min}: {minSelections}
          </span>
          {maxSelections !== null && (
            <span className="rounded-full bg-white px-3 py-1.5 text-[#7A5A00] ring-1 ring-[#D7B65A]/40">
              {t.max}: {maxSelections}
            </span>
          )}
        </div>
      </div>

      <div className="grid gap-3">
        {group.values.map((value) => {
          const selected = selections.includes(value.id);
          const extraPrice = getExtraPrice(value);
          const disabled = !selected && maxReached;

          return (
            <label
              key={value.id}
              className={`group flex cursor-pointer items-center justify-between gap-4 rounded-2xl border p-4 transition-colors duration-150 focus-within:ring-2 focus-within:ring-[#B88700] focus-within:ring-offset-2 ${
                selected
                  ? "border-[#B88700] bg-white shadow-sm"
                  : disabled
                    ? "cursor-not-allowed border-[#F3D98B] bg-[#FFF9E8] opacity-60"
                    : "border-[#F3D98B] bg-white/70 hover:border-[#B88700]/60 hover:bg-white"
              }`}
            >
              <span className="flex min-w-0 flex-1 items-center gap-3">
                <span
                  className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg border transition-colors duration-150 ${
                    selected
                      ? "border-[#B88700] bg-[#B88700] text-white"
                      : "border-[#D7B65A] bg-white text-transparent"
                  }`}
                >
                  <Check size={16} />
                </span>
                <input
                  type="checkbox"
                  name={group.id}
                  checked={selected}
                  disabled={disabled}
                  onChange={() => onToggle(group, value)}
                  className="sr-only"
                  aria-label={isRtl ? value.nameAr : value.nameEn}
                />
                <span className="min-w-0">
                  <span className="block truncate text-base font-black text-[#3B2E07]">
                    {isRtl ? value.nameAr : value.nameEn}
                  </span>
                  {selected && (
                    <span className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-[#B88700]">
                      <CheckCircle2 size={13} />
                      {t.selected}
                    </span>
                  )}
                </span>
              </span>

              <span
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-black sm:text-sm ${
                  extraPrice > 0
                    ? "bg-[#7A5A00] text-white"
                    : "bg-[#FFF4CC] text-[#7A5A00]"
                }`}
                dir="ltr"
              >
                {extraPrice > 0 ? (
                  <>
                    <Plus size={13} className="inline" />{" "}
                    {formatMoney(extraPrice, currency)}
                  </>
                ) : (
                  <>
                    <Minus size={13} className="inline" /> 0
                  </>
                )}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

function OptionGroupCard({
  group,
  currency,
  lang,
  selections,
  isValid,
  onToggle,
  onClear,
}: {
  group: PublicProductOptionGroup;
  currency: string;
  lang: MenuLang;
  selections: string[];
  isValid: boolean;
  onToggle: (
    group: PublicProductOptionGroup,
    value: PublicProductOptionValue,
  ) => void;
  onClear: (groupId: string) => void;
}) {
  const isRtl = lang === "ar";
  const t = copy[lang];
  const groupName = isRtl ? group.nameAr : group.nameEn;
  const multiple = isMultipleGroup(group);
  const minSelections = getMinSelections(group);
  const maxSelections = getMaxSelections(group);
  const required = isRequiredGroup(group);
  const maxReached =
    maxSelections !== null && selections.length >= maxSelections;

  return (
    <fieldset
      className={`rounded-[2rem] border bg-white/92 p-4 shadow-sm transition-colors duration-150 sm:p-5 ${
        isValid ? "border-white" : "border-amber-300 ring-2 ring-amber-100"
      }`}
    >
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
        <legend className="text-xl font-black tracking-tight text-[#083D2E]">
          {groupName}
        </legend>
        <div className="flex flex-wrap gap-2 text-[11px] font-black">
          {!required && selections.length > 0 && (
            <button
              type="button"
              onClick={() => onClear(group.id)}
              className="rounded-full bg-white px-3 py-1.5 text-[#0A4F39] ring-1 ring-[#0A4F39]/20 transition-colors duration-150 hover:bg-[#0A4F39] hover:text-white"
            >
              {t.clear}
            </button>
          )}
          <span
            className={`rounded-full px-3 py-1.5 ${
              required
                ? "bg-[#FFF4CC] text-[#7A5A00]"
                : "bg-slate-100 text-slate-500"
            }`}
          >
            {required ? t.required : t.optional}
          </span>
          <span className="rounded-full bg-[#EEF3FB] px-3 py-1.5 text-slate-600">
            {t.min}: {minSelections}
          </span>
          {maxSelections !== null && (
            <span className="rounded-full bg-[#EEF3FB] px-3 py-1.5 text-slate-600">
              {t.max}: {maxSelections}
            </span>
          )}
        </div>
      </div>

      <div className="grid gap-3">
        {group.values.map((value) => {
          const selected = selections.includes(value.id);
          const optionPrice = getOptionPrice(value);
          const inputType = multiple ? "checkbox" : "radio";
          const disabled = multiple && !selected && maxReached;

          return (
            <label
              key={value.id}
              className={`group flex cursor-pointer items-center justify-between gap-4 rounded-2xl border p-4 transition-colors duration-150 focus-within:ring-2 focus-within:ring-[#0A4F39] focus-within:ring-offset-2 ${
                selected
                  ? "border-[#0A4F39] bg-[#0A4F39]/5 shadow-sm"
                  : disabled
                    ? "cursor-not-allowed border-slate-100 bg-slate-50 opacity-60"
                    : "border-slate-200 bg-white hover:border-[#0A4F39]/40 hover:bg-[#F8FAFC]"
              }`}
            >
              <span className="flex min-w-0 flex-1 items-center gap-3">
                <span
                  className={`grid h-7 w-7 shrink-0 place-items-center border transition-colors duration-150 ${
                    multiple ? "rounded-lg" : "rounded-full"
                  } ${
                    selected
                      ? "border-[#0A4F39] bg-[#0A4F39] text-white"
                      : "border-slate-300 bg-white text-transparent"
                  }`}
                >
                  {multiple ? (
                    <Check size={16} />
                  ) : (
                    <span className="h-2.5 w-2.5 rounded-full bg-current" />
                  )}
                </span>
                <input
                  type={inputType}
                  name={group.id}
                  checked={selected}
                  disabled={disabled}
                  onChange={() => onToggle(group, value)}
                  className="sr-only"
                  aria-label={isRtl ? value.nameAr : value.nameEn}
                />
                <span className="min-w-0">
                  <span className="block truncate text-base font-black text-[#13201D]">
                    {isRtl ? value.nameAr : value.nameEn}
                  </span>
                  {selected && (
                    <span className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-[#0A4F39]">
                      <CheckCircle2 size={13} />
                      {t.selected}
                    </span>
                  )}
                </span>
              </span>

              <span
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-black sm:text-sm ${
                  optionPrice > 0
                    ? "bg-[#FFF4CC] text-[#7A5A00]"
                    : "bg-slate-100 text-slate-500"
                }`}
                dir="ltr"
              >
                {optionPrice > 0 ? (
                  <>
                    <Plus size={13} className="inline" />{" "}
                    {formatMoney(optionPrice, currency)}
                  </>
                ) : (
                  <>
                    <Minus size={13} className="inline" /> 0
                  </>
                )}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

function PriceRow({
  label,
  value,
  strong = false,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-between gap-4 ${
        strong ? "text-xl text-[#083D2E]" : ""
      }`}
    >
      <span>{label}</span>
      <span className="font-black" dir="ltr">
        {value}
      </span>
    </div>
  );
}
