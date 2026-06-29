"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, Globe2 } from "lucide-react";
import type { MenuLang, PublicRestaurant } from "@/client/types/menu";
import { fadeIn, slideUp, staggerContainer } from "@/client/lib/animations";

interface RestaurantHeroProps {
  restaurant: PublicRestaurant;
  lang: MenuLang;
  onLangToggle: () => void;
}

export function RestaurantHero({
  restaurant,
  lang,
  onLangToggle,
}: RestaurantHeroProps) {
  const isRtl = lang === "ar";
  const name = isRtl ? restaurant.nameAr : restaurant.nameEn;
  const subtitle = restaurant.nameEn !== name ? restaurant.nameEn : null;
  const description = isRtl
    ? restaurant.descriptionAr
    : restaurant.descriptionEn;
  const fallbackDescription = isRtl
    ? restaurant.descriptionEn
    : restaurant.descriptionAr;
  const navItems = isRtl
    ? ["القائمة", "عن المطعم", "المعرض", "تواصل"]
    : ["Menu", "About", "Gallery", "Contact"];
  const statusLabel = isRtl ? "مفتوح اليوم" : "Open Today";
  const navItemClass = isRtl
    ? "rounded-full px-4 py-2 text-xs font-bold text-white/72 transition hover:bg-white/10 hover:text-[#E8C36A]"
    : "rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-white/72 transition hover:bg-white/10 hover:text-[#E8C36A]";
  const mobileNavItemClass = isRtl
    ? "shrink-0 rounded-full px-3 py-2 text-[11px] font-bold text-white/72 transition hover:bg-white/10 hover:text-[#E8C36A]"
    : "shrink-0 rounded-full px-3 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/72 transition hover:bg-white/10 hover:text-[#E8C36A]";

  return (
    <section className="relative min-h-[520px] w-full overflow-hidden bg-[#0F0F10] text-white">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,#0F0F10_0%,#171719_48%,#1B1B1D_100%)]" />
      <div className="absolute left-1/2 top-[45%] h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(214,168,79,0.32)_0%,rgba(214,168,79,0.12)_38%,rgba(214,168,79,0)_72%)] blur-2xl sm:h-[520px] sm:w-[520px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_34%)]" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0F0F10] to-transparent" />

      <div className="relative mx-auto flex min-h-[520px] w-full max-w-6xl flex-col px-5 py-5 sm:px-8 lg:px-10">
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          className="relative z-20 flex items-center justify-center"
        >
          <button
            onClick={onLangToggle}
            aria-label={isRtl ? "تغيير اللغة إلى الإنجليزية" : "Switch language to Arabic"}
            className="absolute left-0 top-0 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-black text-white shadow-[0_16px_50px_rgba(0,0,0,0.22)] backdrop-blur-xl transition hover:border-[#D6A84F]/50 hover:bg-white/15"
          >
            <Globe2 size={14} />
            {isRtl ? "English" : "عربي"}
          </button>
          {/* 
          <nav
            aria-label={isRtl ? "روابط المطعم" : "Restaurant navigation"}
            className="hidden rounded-full border border-white/12 bg-white/[0.08] px-2 py-2 shadow-[0_18px_60px_rgba(0,0,0,0.24)] backdrop-blur-2xl sm:flex"
          >
            {navItems.map((item) => (
              <span key={item} className={navItemClass}>
                {item}
              </span>
            ))}
          </nav> */}

          <div className="absolute right-0 top-0 h-11 w-11 overflow-hidden rounded-full border border-[#D6A84F]/60 bg-white/10 shadow-[0_12px_34px_rgba(214,168,79,0.18)] backdrop-blur-xl">
            {restaurant.logo ? (
              <Image
                src={restaurant.logo}
                alt={name}
                fill
                unoptimized
                className="object-cover"
              />
            ) : (
              <span className="flex h-full w-full items-center justify-center text-base font-black text-[#E8C36A]">
                {name.charAt(0)}
              </span>
            )}
          </div>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="relative z-10 flex flex-1 flex-col items-center justify-center pb-8 pt-20 text-center sm:pt-16"
        >
          <motion.div variants={slideUp} className="mb-8">
            <div className="relative h-36 w-36 overflow-hidden rounded-full border border-[#D6A84F]/80 bg-white/[0.08] p-1 shadow-[0_30px_90px_rgba(0,0,0,0.45),0_0_70px_rgba(214,168,79,0.24)] backdrop-blur-xl sm:h-44 sm:w-44">
              <div className="relative h-full w-full overflow-hidden rounded-full bg-[#181818]">
                {restaurant.logo ? (
                  <Image
                    src={restaurant.logo}
                    alt={name}
                    fill
                    unoptimized
                    className="object-cover"
                    priority
                  />
                ) : (
                  <span className="flex h-full w-full items-center justify-center text-6xl font-black text-[#E8C36A] sm:text-7xl">
                    {name.charAt(0)}
                  </span>
                )}
              </div>
            </div>
          </motion.div>

          <motion.div variants={slideUp} className="max-w-4xl">
            <h1 className="text-5xl font-black leading-[0.98] tracking-tight text-white sm:text-7xl lg:text-8xl">
              {name}
            </h1>

            {subtitle && (
              <p className="mt-5 text-lg font-semibold uppercase tracking-[0.32em] text-[#E8C36A]/90 sm:text-xl">
                {subtitle}
              </p>
            )}

            {(description || fallbackDescription) && (
              <p className="mx-auto mt-6 max-w-2xl text-base font-medium leading-8 text-white/68 sm:text-lg">
                {description || fallbackDescription}
              </p>
            )}
          </motion.div>

          {/* <motion.div
            variants={slideUp}
            className="mt-8 flex w-full justify-center sm:hidden"
          >
            <nav
              aria-label={isRtl ? "روابط المطعم" : "Restaurant navigation"}
              className="flex max-w-full gap-1 overflow-x-auto rounded-full border border-white/12 bg-white/[0.08] p-1.5 shadow-[0_18px_60px_rgba(0,0,0,0.24)] backdrop-blur-2xl"
            >
              {navItems.map((item) => (
                <span key={item} className={mobileNavItemClass}>
                  {item}
                </span>
              ))}
            </nav>
          </motion.div> */}
        </motion.div>

        <div className="pointer-events-none absolute left-8 top-24 hidden h-px w-24 bg-gradient-to-r from-transparent via-[#D6A84F]/60 to-transparent lg:block" />
        <div className="pointer-events-none absolute bottom-20 right-8 hidden h-px w-24 bg-gradient-to-r from-transparent via-[#D6A84F]/60 to-transparent lg:block" />
      </div>
    </section>
  );
}
