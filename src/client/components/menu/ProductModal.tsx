"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Modal } from "antd";
import {
  Check,
  CheckCircle2,
  ChefHat,
  Minus,
  Plus,
  ShoppingBag,
  Star,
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

  useEffect(() => {
    reset(product);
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
        if (open) window.setTimeout(() => headingRef.current?.focus(), 80);
      }}
      footer={null}
      centered
      width={720}
      closeIcon={
        <span className="grid h-10 w-10 place-items-center rounded-full border border-white/70 bg-white/90 text-slate-700 shadow-[0_12px_30px_rgba(15,23,42,0.16)] backdrop-blur-xl transition hover:bg-white hover:text-[#0A4F39]">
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
      className="overflow-hidden rounded-[30px]"
    >
      {product && (
        <div
          dir={isRtl ? "rtl" : "ltr"}
          className="max-h-[88vh] overflow-y-auto bg-[#F8FAFC]"
        >
          <div className="relative h-[280px] w-full overflow-hidden bg-slate-100 sm:h-[340px]">
            {product.image ? (
              <Image
                src={product.image}
                alt={primaryName}
                fill
                unoptimized
                className={`object-cover ${product.isAvailable ? "" : "grayscale"}`}
                priority
              />
            ) : (
              <div
                className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${gradient}`}
              >
                <ShoppingBag
                  size={76}
                  className="text-white/78 drop-shadow-xl"
                />
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-white/5" />

            <div className="absolute bottom-5 left-5 right-5">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                {categoryName && (
                  <span className="rounded-full border border-white/25 bg-white/18 px-4 py-2 text-xs font-black text-white shadow-[0_12px_28px_rgba(0,0,0,0.18)] backdrop-blur-xl">
                    {categoryName}
                  </span>
                )}
                {product.isFeatured && (
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-white/88 px-4 py-2 text-xs font-black shadow-[0_12px_28px_rgba(0,0,0,0.16)] backdrop-blur-xl"
                    style={{ color: primaryColor }}
                  >
                    <Star size={13} fill="currentColor" />
                    {isRtl ? "مميز" : "Featured"}
                  </span>
                )}
              </div>

              <h2
                ref={headingRef}
                tabIndex={-1}
                className="max-w-xl text-3xl font-black leading-tight text-white outline-none sm:text-4xl"
              >
                {primaryName}
              </h2>
            </div>
          </div>

          <div className="space-y-6 p-5 sm:p-7">
            <div className="rounded-3xl border border-white bg-white p-5 shadow-sm">
              <div className="mb-4 flex flex-wrap items-center gap-2">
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
              </div>

              {altName && altName !== primaryName && (
                <p
                  className="text-sm font-bold text-slate-400"
                  dir={isRtl ? "ltr" : "rtl"}
                >
                  {altName}
                </p>
              )}
              {description && (
                <p className="mt-3 text-base font-medium leading-8 text-slate-600">
                  {description}
                </p>
              )}
            </div>

            <section
              aria-labelledby="customization-heading"
              className="space-y-4"
            >
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h3
                    id="customization-heading"
                    className="text-2xl font-black text-[#083D2E]"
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
                  <div className="mb-4 rounded-3xl border border-[#D7B65A]/40 bg-[#FFF9E8] p-4">
                    <h4 className="text-xl font-black text-[#7A5A00]">
                      {t.extras}
                    </h4>
                    <p className="mt-1 text-sm font-bold text-[#8A6B1F]/80">
                      {t.extrasHint}
                    </p>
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

            <div className="sticky bottom-0 -mx-5 -mb-5 border-t border-slate-200 bg-white/95 p-5 shadow-[0_-18px_50px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:-mx-7 sm:-mb-7 sm:p-7">
              <div className="mb-5 grid gap-3 rounded-3xl bg-slate-50 p-4 text-sm font-bold text-slate-600">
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
                className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-[#0A4F39] px-6 text-base font-black text-white shadow-[0_18px_38px_rgba(10,79,57,0.24)] transition hover:-translate-y-0.5 hover:bg-[#083D2E] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 disabled:shadow-none disabled:hover:translate-y-0"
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
      className={`rounded-3xl border p-4 shadow-sm transition sm:p-5 ${
        isValid
          ? "border-[#F3D98B] bg-[#FFFCF2]"
          : "border-amber-400 bg-[#FFF7E0]"
      }`}
    >
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <legend className="text-xl font-black text-[#7A5A00]">
          {groupName}
        </legend>
        <div className="flex flex-wrap gap-2 text-[11px] font-black">
          {!required && selections.length > 0 && (
            <button
              type="button"
              onClick={() => onClear(group.id)}
              className="rounded-full bg-white px-3 py-1.5 text-[#7A5A00] ring-1 ring-[#D7B65A]/50 transition hover:bg-[#7A5A00] hover:text-white"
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
              className={`group flex cursor-pointer items-center justify-between gap-4 rounded-2xl border p-4 transition ${
                selected
                  ? "border-[#B88700] bg-white shadow-[0_14px_32px_rgba(184,135,0,0.14)]"
                  : disabled
                    ? "cursor-not-allowed border-[#F3D98B] bg-[#FFF9E8] opacity-60"
                    : "border-[#F3D98B] bg-white/70 hover:border-[#B88700]/60 hover:bg-white"
              }`}
            >
              <span className="flex min-w-0 items-center gap-3">
                <span
                  className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg border transition ${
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
                className={`shrink-0 rounded-full px-3 py-1.5 text-sm font-black ${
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
      className={`rounded-3xl border bg-white p-4 shadow-sm transition sm:p-5 ${
        isValid ? "border-white" : "border-amber-300"
      }`}
    >
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <legend className="text-xl font-black text-[#083D2E]">
          {groupName}
        </legend>
        <div className="flex flex-wrap gap-2 text-[11px] font-black">
          {!required && selections.length > 0 && (
            <button
              type="button"
              onClick={() => onClear(group.id)}
              className="rounded-full bg-white px-3 py-1.5 text-[#0A4F39] ring-1 ring-[#0A4F39]/20 transition hover:bg-[#0A4F39] hover:text-white"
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
              className={`group flex cursor-pointer items-center justify-between gap-4 rounded-2xl border p-4 transition ${
                selected
                  ? "border-[#0A4F39] bg-[#0A4F39]/5 shadow-[0_14px_32px_rgba(10,79,57,0.10)]"
                  : disabled
                    ? "cursor-not-allowed border-slate-100 bg-slate-50 opacity-60"
                    : "border-slate-200 bg-white hover:border-[#0A4F39]/40 hover:bg-[#F8FAFC]"
              }`}
            >
              <span className="flex min-w-0 items-center gap-3">
                <span
                  className={`grid h-7 w-7 shrink-0 place-items-center border transition ${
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
                className={`shrink-0 rounded-full px-3 py-1.5 text-sm font-black ${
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
