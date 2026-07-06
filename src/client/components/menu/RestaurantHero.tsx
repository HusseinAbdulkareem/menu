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
import { useMenuTheme } from "@/client/themes/useMenuTheme";
import type { MenuTheme } from "@/client/themes/types";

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
  const theme = useMenuTheme();
  const hero = theme.hero;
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
      className={hero.sectionClassName}
    >
      <div className={hero.baseGradientClassName} />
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
      <div className={hero.imageOverlayClassName} />

      <div className={hero.containerClassName}>
        <div className={hero.topBarClassName}>
          <button
            type="button"
            onClick={onLangToggle}
            className={hero.langToggleClassName}
            aria-label={
              isRtl ? "تغيير اللغة إلى الإنجليزية" : "Switch language to Arabic"
            }
          >
            <Languages size={14} />
            {isRtl ? "English" : "عربي"}
          </button>

          <div className="inline-flex items-center gap-2">
            <span
              className={`${hero.statusDotBaseClassName} ${
                restaurant.isOpen ? hero.statusDotOpenClassName : hero.statusDotClosedClassName
              }`}
              aria-hidden="true"
            />
            <span>{statusLabel}</span>
          </div>
        </div>

        <div
          className={`${hero.contentWrapperClassName} ${
            isRtl ? "justify-end text-right" : "justify-start text-left"
          }`}
        >
          <div className="max-w-xl">
            <p className={hero.eyebrowClassName}>MenuFlow</p>
            <h1 className={hero.titleClassName}>{name}</h1>
            {description && (
              <p className={hero.descriptionClassName}>{description}</p>
            )}

            <div className={hero.infoPillsWrapperClassName}>
              {restaurant.workingHours && (
                <InfoPill
                  icon={<Clock size={15} />}
                  value={restaurant.workingHours}
                  dir="ltr"
                  theme={hero}
                />
              )}
              {restaurant.address && (
                <InfoPill
                  icon={<MapPin size={15} />}
                  value={restaurant.address}
                  theme={hero}
                />
              )}
              {restaurant.phone && (
                <InfoPill
                  icon={<Phone size={15} />}
                  value={restaurant.phone}
                  dir="ltr"
                  theme={hero}
                />
              )}
            </div>

            {actions.length > 0 && (
              <nav
                aria-label={isRtl ? "روابط المطعم" : "Restaurant actions"}
                className={hero.actionsWrapperClassName}
              >
                {actions.map((action) => (
                  <a
                    key={action.label}
                    href={action.href}
                    target={action.external ? "_blank" : undefined}
                    rel={action.external ? "noopener noreferrer" : undefined}
                    aria-label={action.ariaLabel}
                    title={action.label}
                    className={hero.actionButtonClassName}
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
  theme,
}: {
  icon: ReactNode;
  value: string;
  dir?: "ltr";
  theme: MenuTheme["hero"];
}) {
  return (
    <span className={theme.infoPillClassName}>
      <span className={theme.infoPillIconClassName}>{icon}</span>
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
