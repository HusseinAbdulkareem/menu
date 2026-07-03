"use client";

import Image from "next/image";
import { useState } from "react";
import type { ReactNode } from "react";
import {
  AtSign,
  Clock,
  ExternalLink,
  Globe2,
  Languages,
  MapPin,
  Music2,
  Phone,
} from "lucide-react";
import type { MenuLang, PublicRestaurant } from "@/client/types/menu";
import { IMAGE_BLUR_DATA_URL } from "@/client/lib/image";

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
  const [coverLoaded, setCoverLoaded] = useState(false);
  const [coverError, setCoverError] = useState(false);

  const isRtl = lang === "ar";
  const name = isRtl ? restaurant.nameAr : restaurant.nameEn;
  const description = isRtl
    ? restaurant.descriptionAr || restaurant.descriptionEn
    : restaurant.descriptionEn || restaurant.descriptionAr;
  const statusLabel = restaurant.isOpen
    ? isRtl
      ? "مفتوح الآن"
      : "Open now"
    : isRtl
      ? "مغلق"
      : "Closed";
  const actions = getRestaurantActions(restaurant, isRtl);
  const navItems = isRtl
    ? ["القائمة", "عن المطعم", "اتصل بنا"]
    : ["Menu", "Our Space", "Our Story"];

  return (
    <section
      aria-label={isRtl ? "مقدمة المطعم" : "Restaurant hero"}
      className="relative isolate overflow-hidden bg-[#151611] text-white"
    >
      <div className="absolute inset-0 bg-[linear-gradient(135deg,#171916_0%,#31291D_55%,#151611_100%)]" />
      {restaurant.coverImage && !coverError ? (
        <Image
          src={restaurant.coverImage}
          alt={isRtl ? `صورة غلاف ${name}` : `${name} cover image`}
          fill
          unoptimized
          priority
          placeholder="blur"
          blurDataURL={IMAGE_BLUR_DATA_URL}
          sizes="100vw"
          onLoad={() => setCoverLoaded(true)}
          onError={() => setCoverError(true)}
          className={`object-cover transition-opacity duration-500 ${
            coverLoaded ? "opacity-80" : "opacity-0"
          }`}
        />
      ) : null}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,13,10,0.86),rgba(12,13,10,0.42)_48%,rgba(12,13,10,0.86)),linear-gradient(0deg,rgba(12,13,10,0.62),rgba(12,13,10,0.14)_42%,rgba(12,13,10,0.64))]" />

      <div className="relative mx-auto flex min-h-[390px] w-full max-w-7xl flex-col px-4 sm:min-h-[430px] sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between gap-4 border-b border-white/10 text-xs font-bold">
          <button
            type="button"
            onClick={onLangToggle}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-white backdrop-blur-md transition-colors duration-150 hover:bg-white/16 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            aria-label={
              isRtl ? "تغيير اللغة إلى الإنجليزية" : "Switch language to Arabic"
            }
          >
            <Languages size={14} />
            {isRtl ? "English" : "عربي"}
          </button>

          <nav
            aria-label={isRtl ? "روابط الصفحة" : "Page links"}
            className="hidden items-center gap-8 md:flex"
          >
            {navItems.map((item, index) => (
              <span
                key={item}
                className={index === 0 ? "text-[#F4B161]" : "text-white/82"}
              >
                {item}
              </span>
            ))}
          </nav>

          <div className="inline-flex items-center gap-2">
            <span
              className={`h-2 w-2 rounded-full ${
                restaurant.isOpen ? "bg-emerald-300" : "bg-rose-300"
              }`}
              aria-hidden="true"
            />
            <span>{statusLabel}</span>
          </div>
        </div>

        <div
          className={`flex flex-1 items-center py-10 sm:py-12 ${
            isRtl ? "justify-end text-right" : "justify-start text-left"
          }`}
        >
          <div className="max-w-xl">
            <p className="mb-3 text-xs font-black uppercase tracking-[0.22em] text-[#F4B161]">
              MenuFlow
            </p>
            <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl">
              {name}
            </h1>
            {description && (
              <p className="mt-4 max-w-lg text-sm font-semibold leading-7 text-white/82 sm:text-base">
                {description}
              </p>
            )}

            <div className="mt-6 flex flex-wrap gap-2.5">
              {restaurant.workingHours && (
                <InfoPill
                  icon={<Clock size={15} />}
                  value={restaurant.workingHours}
                  dir="ltr"
                />
              )}
              {restaurant.address && (
                <InfoPill icon={<MapPin size={15} />} value={restaurant.address} />
              )}
              {restaurant.phone && (
                <InfoPill
                  icon={<Phone size={15} />}
                  value={restaurant.phone}
                  dir="ltr"
                />
              )}
            </div>

            {actions.length > 0 && (
              <nav
                aria-label={isRtl ? "روابط المطعم" : "Restaurant actions"}
                className="mt-5 flex flex-wrap gap-2.5"
              >
                {actions.map((action) => (
                  <a
                    key={action.label}
                    href={action.href}
                    target={action.external ? "_blank" : undefined}
                    rel={action.external ? "noopener noreferrer" : undefined}
                    aria-label={action.ariaLabel}
                    title={action.label}
                    className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/12 text-white backdrop-blur-md transition-colors duration-150 hover:bg-[#F4B161] hover:text-[#211206] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                  >
                    {action.icon}
                    <span className="sr-only">{action.label}</span>
                  </a>
                ))}
              </nav>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoPill({
  icon,
  value,
  dir,
}: {
  icon: ReactNode;
  value: string;
  dir?: "ltr";
}) {
  return (
    <span className="inline-flex max-w-full items-center gap-2 rounded-full bg-black/28 px-3 py-2 text-xs font-bold text-white/88 backdrop-blur-md">
      <span className="text-[#F4B161]">{icon}</span>
      <span className="truncate" dir={dir}>
        {value}
      </span>
    </span>
  );
}

export function RestaurantHeroSkeleton() {
  return (
    <section
      aria-hidden="true"
      className="relative isolate min-h-[390px] overflow-hidden bg-[#151611] sm:min-h-[430px]"
    >
      <div className="absolute inset-0 animate-pulse bg-[linear-gradient(135deg,#171916_0%,#31291D_55%,#151611_100%)]" />
      <div className="relative mx-auto flex min-h-[390px] w-full max-w-7xl flex-col px-4 sm:min-h-[430px] sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between border-b border-white/10">
          <div className="h-8 w-20 rounded-full bg-white/12" />
          <div className="h-3 w-40 rounded-full bg-white/12" />
          <div className="h-3 w-24 rounded-full bg-white/12" />
        </div>
        <div className="flex flex-1 items-center py-10">
          <div className="w-full max-w-xl space-y-4">
            <div className="h-3 w-24 rounded-full bg-white/14" />
            <div className="h-12 w-2/3 rounded-2xl bg-white/18" />
            <div className="h-4 w-full rounded-full bg-white/12" />
            <div className="h-4 w-4/5 rounded-full bg-white/12" />
            <div className="flex gap-2">
              <div className="h-9 w-28 rounded-full bg-white/12" />
              <div className="h-9 w-32 rounded-full bg-white/12" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function getRestaurantActions(restaurant: PublicRestaurant, isRtl: boolean) {
  return [
    restaurant.phone
      ? {
          label: isRtl ? "اتصال" : "Phone",
          ariaLabel: isRtl
            ? `اتصل بـ ${restaurant.phone}`
            : `Call ${restaurant.phone}`,
          href: `tel:${restaurant.phone.replace(/\s/g, "")}`,
          icon: <Phone size={17} />,
        }
      : null,
    restaurant.instagram
      ? {
          label: "Instagram",
          ariaLabel: isRtl ? "افتح إنستغرام" : "Open Instagram",
          href: socialUrl("https://instagram.com/", restaurant.instagram),
          icon: <AtSign size={17} />,
          external: true,
        }
      : null,
    restaurant.facebook
      ? {
          label: "Facebook",
          ariaLabel: isRtl ? "افتح فيسبوك" : "Open Facebook",
          href: socialUrl("https://facebook.com/", restaurant.facebook),
          icon: <Globe2 size={17} />,
          external: true,
        }
      : null,
    restaurant.tiktok
      ? {
          label: "TikTok",
          ariaLabel: isRtl ? "افتح تيك توك" : "Open TikTok",
          href: socialUrl("https://tiktok.com/@", restaurant.tiktok),
          icon: <Music2 size={17} />,
          external: true,
        }
      : null,
    restaurant.website
      ? {
          label: isRtl ? "الموقع" : "Website",
          ariaLabel: isRtl ? "افتح موقع المطعم" : "Open restaurant website",
          href: normalizeExternalUrl(restaurant.website),
          icon: <ExternalLink size={17} />,
          external: true,
        }
      : null,
  ].filter(Boolean) as {
    label: string;
    ariaLabel: string;
    href: string;
    icon: ReactNode;
    external?: boolean;
  }[];
}

function normalizeExternalUrl(value: string) {
  if (/^https?:\/\//i.test(value)) return value;
  return `https://${value}`;
}

function socialUrl(baseUrl: string, value: string) {
  if (/^https?:\/\//i.test(value)) return value;
  return `${baseUrl}${value.replace(/^@/, "")}`;
}
