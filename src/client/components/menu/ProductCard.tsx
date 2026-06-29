"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, ShoppingBag, Star, XCircle } from "lucide-react";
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

export function ProductCard({ product, currency, lang, primaryColor, onClick }: ProductCardProps) {
  const isRtl = lang === "ar";
  const primaryName = isRtl ? product.nameAr : product.nameEn;
  const secondaryName = isRtl ? product.nameEn : product.nameAr;
  const description = isRtl ? product.descriptionAr : product.descriptionEn;
  const gradient = getProductGradient(product.id);
  const price = parseFloat(product.price);
  const formattedPrice = isNaN(price) ? product.price : price.toFixed(2);

  return (
    <motion.article
      variants={slideUp}
      whileHover={{ y: -8, scale: 1.01, transition: { duration: 0.24, ease: [0.16, 1, 0.3, 1] } }}
      className="group relative cursor-pointer overflow-hidden rounded-[28px] border border-white/75 bg-white/75 p-3 shadow-[0_18px_55px_rgba(15,23,42,0.10)] backdrop-blur-2xl transition-all duration-300 hover:border-orange-200/80 hover:bg-white/85 hover:shadow-[0_28px_80px_rgba(15,23,42,0.16)]"
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={primaryName}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") onClick(); }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.12),transparent_38%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-orange-200 to-transparent" />

      <div className="relative grid gap-4 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-5">
        <div className="relative min-h-[210px] overflow-hidden rounded-[28px] bg-slate-100 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.55)] sm:min-h-[180px]">
          {product.image ? (
            <Image
              src={product.image}
              alt={primaryName}
              fill
              unoptimized
              className={`object-cover transition duration-500 group-hover:scale-105 ${
                product.isAvailable ? "" : "grayscale"
              }`}
            />
          ) : (
            <div
              className={`grid h-full min-h-[210px] place-items-center bg-gradient-to-br ${gradient} sm:min-h-[180px]`}
              aria-hidden="true"
            >
              <ShoppingBag size={46} className="text-white/82 drop-shadow-lg" />
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-white/10" />

          <div className="absolute left-3 right-3 top-3 flex flex-wrap items-center gap-2">
            {product.isFeatured && (
              <span
                className="inline-flex items-center gap-1.5 rounded-full border border-white/50 bg-white/82 px-3 py-1.5 text-[11px] font-black text-orange-600 shadow-[0_10px_24px_rgba(15,23,42,0.14)] backdrop-blur-xl"
                style={{ color: primaryColor }}
              >
                <Star size={12} fill="currentColor" />
                {isRtl ? "مميز" : "Featured"}
              </span>
            )}

            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-black shadow-[0_10px_24px_rgba(15,23,42,0.14)] backdrop-blur-xl ${
                product.isAvailable
                  ? "border-emerald-200/80 bg-emerald-50/90 text-emerald-700"
                  : "border-slate-200/80 bg-slate-100/90 text-slate-500"
              }`}
            >
              {product.isAvailable ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
              {product.isAvailable
                ? isRtl
                  ? "متوفر"
                  : "Available"
                : isRtl
                  ? "غير متوفر"
                  : "Unavailable"}
            </span>
          </div>
        </div>

        <div className="flex min-w-0 flex-col justify-between px-1 pb-1 sm:py-2">
          <div>
            <h2 className="text-2xl font-black leading-tight tracking-tight text-brand-ink sm:text-3xl">
              {primaryName}
            </h2>

            {secondaryName && secondaryName !== primaryName && (
              <p className="mt-1 text-sm font-bold text-slate-400" dir={isRtl ? "ltr" : "rtl"}>
                {secondaryName}
              </p>
            )}

            {description && (
              <p className="mt-4 line-clamp-3 text-sm font-medium leading-7 text-slate-500">
                {description}
              </p>
            )}
          </div>

          <div className="mt-6 flex items-end justify-between gap-4 border-t border-slate-950/5 pt-4">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.22em] text-slate-400">
                {isRtl ? "السعر" : "Price"}
              </p>
              <span className="mt-1 block text-2xl font-black leading-none text-brand-ink sm:text-3xl" dir="ltr">
                {currency}&nbsp;{formattedPrice}
              </span>
            </div>

            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-[0_14px_32px_rgba(249,115,22,0.32)] transition duration-300 group-hover:rotate-6 group-hover:scale-105">
              <ShoppingBag size={19} />
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
