"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, Globe2 } from "lucide-react";
import type { MenuLang, PublicRestaurant } from "@/client/types/menu";
import { slideUp, staggerContainer } from "@/client/lib/animations";

interface RestaurantHeroProps {
  restaurant: PublicRestaurant;
  lang: MenuLang;
  onLangToggle: () => void;
}

export function RestaurantHero({ restaurant, lang, onLangToggle }: RestaurantHeroProps) {
  const isRtl = lang === "ar";
  const name = isRtl ? restaurant.nameAr : restaurant.nameEn;
  const altName = isRtl ? restaurant.nameEn : restaurant.nameAr;

  return (
    <section className="relative overflow-hidden text-white">
      {/* Background */}
      {restaurant.coverImage ? (
        <>
          <div className="absolute inset-0">
            <Image
              src={restaurant.coverImage}
              alt={name}
              fill
              unoptimized
              className="object-cover"
              priority
            />
          </div>
          <div className="absolute inset-0 bg-black/55" />
        </>
      ) : (
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${restaurant.primaryColor}e6 0%, ${restaurant.secondaryColor}cc 100%)`,
          }}
        />
      )}

      <div className="relative mx-auto max-w-3xl px-4 pb-10 pt-10">
        {/* Language toggle */}
        <div className="mb-6 flex justify-end">
          <button
            onClick={onLangToggle}
            aria-label="Toggle language"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-black text-white backdrop-blur-sm transition hover:bg-white/25"
          >
            <Globe2 size={13} />
            {isRtl ? "English" : "عربي"}
          </button>
        </div>

        <motion.div variants={staggerContainer} initial="hidden" animate="visible">
          <motion.div variants={slideUp} className="flex items-start gap-5">
            {/* Logo */}
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-white/20 shadow-premium backdrop-blur-sm">
              {restaurant.logo ? (
                <Image
                  src={restaurant.logo}
                  alt={name}
                  fill
                  unoptimized
                  className="object-cover"
                />
              ) : (
                <span className="flex h-full w-full items-center justify-center text-2xl font-black">
                  {name.charAt(0)}
                </span>
              )}
            </div>

            {/* Info */}
            <div className="min-w-0 flex-1">
              <h1 className="text-3xl font-black leading-tight sm:text-4xl">{name}</h1>
              {altName && altName !== name && (
                <p className="mt-0.5 text-sm font-bold text-white/65">{altName}</p>
              )}
              <div className="mt-3 flex flex-wrap items-center gap-3">
                {restaurant.workingHours && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-sm font-bold backdrop-blur-sm">
                    <Clock size={13} />
                    {restaurant.workingHours}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
