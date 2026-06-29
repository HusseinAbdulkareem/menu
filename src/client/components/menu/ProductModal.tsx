"use client";

import Image from "next/image";
import { Modal, Tag } from "antd";
import { ShoppingBag, Star, X } from "lucide-react";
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

  return (
    <Modal
      open={!!product}
      onCancel={onClose}
      footer={null}
      centered
      width={460}
      closeIcon={
        <span className="grid h-8 w-8 place-items-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200">
          <X size={16} />
        </span>
      }
      styles={{ body: { padding: 0 } }}
      className="overflow-hidden rounded-3xl"
    >
      {product && (
        <div dir={isRtl ? "rtl" : "ltr"}>
          {/* Image */}
          {product.image ? (
            <div className="relative h-52 w-full overflow-hidden">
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
              className={`flex h-52 w-full items-center justify-center bg-gradient-to-br ${gradient}`}
            >
              <ShoppingBag size={52} className="text-white/70" />
            </div>
          )}

          <div className="p-6">
            {/* Category + Featured */}
            <div className="flex flex-wrap items-center gap-2">
              {categoryName && (
                <span className="text-xs font-black uppercase tracking-wider text-slate-400">
                  {categoryName}
                </span>
              )}
              {product.isFeatured && (
                <Tag
                  className="rounded-full text-xs"
                  style={{ borderColor: primaryColor, color: primaryColor, backgroundColor: `${primaryColor}18` }}
                >
                  <Star size={10} fill="currentColor" className="mr-0.5 inline" />
                  {isRtl ? "مميز" : "Featured"}
                </Tag>
              )}
            </div>

            <h2 className="mt-2 text-2xl font-black text-brand-ink">{primaryName}</h2>
            {altName && altName !== primaryName && (
              <p className="mt-0.5 text-sm text-slate-400" dir={isRtl ? "ltr" : "rtl"}>
                {altName}
              </p>
            )}
            {description && (
              <p className="mt-3 leading-7 text-slate-600">{description}</p>
            )}

            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
              <span className="text-3xl font-black text-brand-ink" dir="ltr">
                {currency}&nbsp;{isNaN(price) ? product.price : price.toFixed(2)}
              </span>
              <span className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-bold text-emerald-600">
                {isRtl ? "متاح" : "Available"}
              </span>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
