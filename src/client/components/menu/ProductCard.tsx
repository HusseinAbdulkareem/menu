"use client";

import Image from "next/image";
import { Tag } from "antd";
import { motion } from "framer-motion";
import { ShoppingBag, Star } from "lucide-react";
import type { MenuLang, PublicProduct } from "@/client/types/menu";
import { cardHover, slideUp } from "@/client/lib/animations";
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

  return (
    <motion.article
      variants={slideUp}
      whileHover={cardHover}
      className="cursor-pointer rounded-[26px] border border-slate-950/5 bg-white p-4 shadow-sm"
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={primaryName}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") onClick(); }}
    >
      <div className="flex gap-4">
        {/* Product image */}
        {product.image ? (
          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-3xl">
            <Image
              src={product.image}
              alt={primaryName}
              fill
              unoptimized
              className="object-cover"
            />
          </div>
        ) : (
          <div
            className={`grid h-20 w-20 shrink-0 place-items-center rounded-3xl bg-gradient-to-br ${gradient}`}
            aria-hidden="true"
          >
            <ShoppingBag size={26} className="text-white/80" />
          </div>
        )}

        <div className="min-w-0 flex-1">
          {product.isFeatured && (
            <Tag
              className="mb-1 rounded-full text-xs"
              style={{ borderColor: primaryColor, color: primaryColor, backgroundColor: `${primaryColor}18` }}
            >
              <Star size={10} fill="currentColor" className="mr-0.5 inline" />
              {isRtl ? "مميز" : "Featured"}
            </Tag>
          )}
          <h2 className="text-lg font-black leading-tight text-brand-ink">{primaryName}</h2>
          {secondaryName && secondaryName !== primaryName && (
            <p className="text-xs font-medium text-slate-400" dir={isRtl ? "ltr" : "rtl"}>
              {secondaryName}
            </p>
          )}
          {description && (
            <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-slate-500">{description}</p>
          )}
          <div className="mt-3 flex items-center justify-between">
            <span className="text-xl font-black text-brand-ink" dir="ltr">
              {currency}&nbsp;{isNaN(price) ? product.price : price.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
