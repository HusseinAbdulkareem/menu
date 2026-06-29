"use client";

import Image from "next/image";
import { Modal } from "antd";
import { CheckCircle2, Clock, ShoppingBag, Star, X, XCircle } from "lucide-react";
import type { MenuLang, PublicProduct, SelectedProduct } from "@/client/types/menu";
import { getProductGradient } from "@/client/lib/gradient";

interface ProductModalProps {
  selected: SelectedProduct | null;
  currency: string;
  lang: MenuLang;
  primaryColor: string;
  onClose: () => void;
}

export function ProductModal({ selected, currency, lang, primaryColor, onClose }: ProductModalProps) {
  const isRtl = lang === "ar";
  const product: PublicProduct | null = selected?.product ?? null;

  const primaryName = product ? (isRtl ? product.nameAr : product.nameEn) : "";
  const altName = product ? (isRtl ? product.nameEn : product.nameAr) : "";
  const description = product ? (isRtl ? product.descriptionAr : product.descriptionEn) : null;
  const categoryName = product
    ? (isRtl ? selected?.categoryNameAr : selected?.categoryNameEn)
    : null;
  const gradient = product ? getProductGradient(product.id) : "";
  const price = product ? parseFloat(product.price) : 0;
  const formattedPrice = product ? (isNaN(price) ? product.price : price.toFixed(2)) : "";

  return (
    <Modal
      open={!!product}
      onCancel={onClose}
      footer={null}
      centered
      width={560}
      closeIcon={
        <span className="grid h-10 w-10 place-items-center rounded-full border border-white/70 bg-white/80 text-slate-700 shadow-[0_12px_30px_rgba(15,23,42,0.16)] backdrop-blur-xl transition hover:bg-white hover:text-orange-600">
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
      className="overflow-hidden rounded-[32px]"
    >
      {product && (
        <div
          dir={isRtl ? "rtl" : "ltr"}
          className="relative overflow-hidden bg-[linear-gradient(145deg,rgba(255,255,255,0.92)_0%,rgba(248,250,252,0.82)_100%)]"
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.18)_0%,rgba(249,115,22,0)_68%)]" />
          <div className="pointer-events-none absolute -bottom-24 left-8 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(15,15,16,0.08)_0%,rgba(15,15,16,0)_70%)]" />

          <div className="relative h-[320px] w-full overflow-hidden rounded-b-[32px] bg-slate-100">
            {product.image ? (
              <Image
                src={product.image}
                alt={primaryName}
                fill
                unoptimized
                className={`object-cover ${product.isAvailable ? "" : "grayscale"}`}
              />
            ) : (
              <div
                className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${gradient}`}
              >
                <ShoppingBag size={72} className="text-white/72 drop-shadow-xl" />
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-slate-950/10 to-white/5" />

            <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center gap-2">
              {categoryName && (
                <span className="rounded-full border border-white/30 bg-white/18 px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-white shadow-[0_12px_28px_rgba(0,0,0,0.18)] backdrop-blur-xl">
                  {categoryName}
                </span>
              )}

              {product.isFeatured && (
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-white/82 px-4 py-2 text-xs font-black text-orange-600 shadow-[0_12px_28px_rgba(0,0,0,0.16)] backdrop-blur-xl"
                  style={{ color: primaryColor }}
                >
                  <Star size={13} fill="currentColor" />
                  {isRtl ? "مميز" : "Featured"}
                </span>
              )}
            </div>
          </div>

          <div className="relative p-6 sm:p-8">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-black shadow-[0_10px_24px_rgba(15,23,42,0.10)] ${
                  product.isAvailable
                    ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                    : "border-slate-200 bg-slate-100 text-slate-500"
                }`}
              >
                {product.isAvailable ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                {product.isAvailable
                  ? isRtl
                    ? "متاح الآن"
                    : "Available now"
                  : isRtl
                    ? "غير متاح"
                    : "Unavailable"}
              </span>

              <span className="inline-flex items-center gap-2 rounded-full border border-orange-100 bg-orange-50 px-4 py-2 text-xs font-black text-orange-600 shadow-[0_10px_24px_rgba(249,115,22,0.10)]">
                <Clock size={14} />
                {isRtl ? "تفاصيل الطبق" : "Dish details"}
              </span>
            </div>

            <h2 className="text-3xl font-black leading-tight tracking-tight text-brand-ink sm:text-4xl">
              {primaryName}
            </h2>
            {altName && altName !== primaryName && (
              <p className="mt-2 text-sm font-bold text-slate-400" dir={isRtl ? "ltr" : "rtl"}>
                {altName}
              </p>
            )}
            {description && (
              <p className="mt-5 text-base font-medium leading-8 text-slate-600">{description}</p>
            )}

            <div className="mt-8 rounded-[28px] border border-white/80 bg-white/70 p-5 shadow-[0_18px_55px_rgba(15,23,42,0.10)] backdrop-blur-2xl">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.24em] text-slate-400">
                    {isRtl ? "السعر" : "Price"}
                  </p>
                  <span className="mt-2 block text-4xl font-black leading-none text-brand-ink" dir="ltr">
                    {currency}&nbsp;{formattedPrice}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3 text-sm font-black text-white shadow-[0_16px_36px_rgba(249,115,22,0.32)] transition hover:-translate-y-0.5 hover:shadow-[0_20px_42px_rgba(249,115,22,0.38)]"
                >
                  {isRtl ? "إغلاق" : "Close"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
