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
  Sparkles,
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
  const [logoError, setLogoError] = useState(false);

  const isRtl = lang === "ar";
  const name = isRtl ? restaurant.nameAr : restaurant.nameEn;
  const subtitle = restaurant.nameEn !== name ? restaurant.nameEn : null;
  const description = isRtl
    ? restaurant.descriptionAr
    : restaurant.descriptionEn;
  const fallbackDescription = isRtl
    ? restaurant.descriptionEn
    : restaurant.descriptionAr;
  const status = getRestaurantStatus(restaurant, isRtl);
  const actions = getRestaurantActions(restaurant, isRtl);
  const heroLabel = isRtl ? "مقدمة المطعم" : "Restaurant hero";
  const details = [
    restaurant.workingHours
      ? {
          icon: <Clock size={18} />,
          label: isRtl ? "ساعات العمل" : "Hours",
          value: restaurant.workingHours,
        }
      : null,
    restaurant.phone
      ? {
          icon: <Phone size={18} />,
          label: isRtl ? "الهاتف" : "Phone",
          value: restaurant.phone,
          dir: "ltr" as const,
        }
      : null,
    restaurant.address
      ? {
          icon: <MapPin size={18} />,
          label: isRtl ? "العنوان" : "Address",
          value: restaurant.address,
        }
      : null,
  ].filter(Boolean) as {
    icon: ReactNode;
    label: string;
    value: string;
    dir?: "ltr";
  }[];

  return (
    <section
      aria-label={heroLabel}
      className="relative isolate min-h-[620px] overflow-hidden bg-[#101410] text-white sm:min-h-[680px]"
    >
      <div className="absolute inset-0 bg-[linear-gradient(135deg,#111611_0%,#1B1F18_48%,#312414_100%)]" />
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
          className={`object-cover transition-opacity duration-500 ${coverLoaded ? "opacity-[0.78]" : "opacity-0"}`}
        />
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_18%,rgba(232,195,106,0.34),transparent_32%),radial-gradient(circle_at_78%_14%,rgba(255,255,255,0.12),transparent_28%),linear-gradient(135deg,#101410,#302312)]" />
      )}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,13,10,0.82),rgba(7,13,10,0.46)_48%,rgba(7,13,10,0.82)),linear-gradient(0deg,rgba(7,13,10,0.88),rgba(7,13,10,0.16)_45%,rgba(7,13,10,0.78))]" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#F7F9FC] via-[#F7F9FC]/35 to-transparent" />

      <div className="relative mx-auto flex min-h-[620px] w-full max-w-7xl flex-col px-4 py-5 sm:min-h-[680px] sm:px-8 lg:px-10">
        <div className="relative z-20 flex items-center justify-between gap-3">
          <button
            onClick={onLangToggle}
            aria-label={
              isRtl ? "تغيير اللغة إلى الإنجليزية" : "Switch language to Arabic"
            }
            className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/12 px-4 py-2 text-xs font-black text-white shadow-sm backdrop-blur-xl transition-colors duration-150 hover:border-[#E8C36A]/60 hover:bg-white/18 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C36A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111611]"
          >
            <Languages size={15} />
            {isRtl ? "English" : "عربي"}
          </button>

          <div
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-black shadow-sm backdrop-blur-xl ${
              status.isOpen
                ? "border-emerald-300/40 bg-emerald-400/18 text-emerald-50"
                : "border-rose-300/40 bg-rose-400/18 text-rose-50"
            }`}
          >
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                status.isOpen ? "bg-emerald-300" : "bg-rose-300"
              }`}
              aria-hidden="true"
            />
            {status.label}
          </div>
        </div>

        <div className="relative z-10 grid flex-1 items-center gap-10 py-14 lg:grid-cols-[minmax(0,1fr)_420px] lg:py-16">
          <div className="max-w-4xl text-center lg:text-start">
            <div className="mx-auto mb-7 flex h-32 w-32 items-center justify-center rounded-[2.2rem] border border-white/24 bg-white/14 p-2 shadow-lg backdrop-blur-xl lg:mx-0 lg:h-40 lg:w-40">
              <div className="relative h-full w-full overflow-hidden rounded-[1.75rem] bg-[#181818]">
                {restaurant.logo && !logoError ? (
                  <Image
                    src={restaurant.logo}
                    alt={isRtl ? `شعار ${name}` : `${name} logo`}
                    fill
                    unoptimized
                    priority
                    placeholder="blur"
                    blurDataURL={IMAGE_BLUR_DATA_URL}
                    sizes="160px"
                    onError={() => setLogoError(true)}
                    className="object-cover"
                  />
                ) : (
                  <span className="flex h-full w-full items-center justify-center text-6xl font-black text-[#E8C36A] sm:text-7xl">
                    {name.charAt(0)}
                  </span>
                )}
              </div>
            </div>

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E8C36A]/28 bg-black/24 px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-[#F3D78A] backdrop-blur-xl">
              <Sparkles size={14} />
              MenuFlow
            </div>

            <h1 className="text-4xl font-black leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
              {name}
            </h1>

            {subtitle && (
              <p className="mt-4 text-sm font-black uppercase tracking-[0.32em] text-[#E8C36A]/90 sm:text-base">
                {subtitle}
              </p>
            )}

            {(description || fallbackDescription) && (
              <p className="mx-auto mt-6 max-w-2xl text-base font-semibold leading-8 text-white/78 sm:text-lg lg:mx-0">
                {description || fallbackDescription}
              </p>
            )}

            {actions.length > 0 && (
              <nav
                aria-label={isRtl ? "روابط المطعم" : "Restaurant actions"}
                className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start"
              >
                {actions.map((action) => (
                  <a
                    key={action.label}
                    href={action.href}
                    target={action.external ? "_blank" : undefined}
                    rel={action.external ? "noopener noreferrer" : undefined}
                    aria-label={action.ariaLabel}
                    title={action.label}
                    className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/18 bg-white/14 text-white backdrop-blur-xl transition-colors duration-150 hover:border-[#E8C36A]/70 hover:bg-[#E8C36A] hover:text-[#1E160C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C36A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111611]"
                  >
                    {action.icon}
                    <span className="sr-only">{action.label}</span>
                  </a>
                ))}
              </nav>
            )}
          </div>
          {/* 
          {details.length > 0 && (
            <div className="lg:justify-self-end">
              <div className="rounded-[2rem] border border-white/18 bg-white/[0.14] p-4 shadow-lg backdrop-blur-xl sm:p-5">
                <div className="rounded-[1.5rem] border border-white/14 bg-black/18 p-4">
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <p className="text-sm font-black uppercase tracking-[0.22em] text-white/58">
                      {isRtl ? "معلومات المطعم" : "Restaurant Info"}
                    </p>
                    <Globe2 size={18} className="text-[#E8C36A]" />
                  </div>

                  <div className="space-y-3">
                    {details.map((detail) => (
                      <div
                        key={detail.label}
                        className="flex items-center gap-3 rounded-2xl border border-white/12 bg-white/[0.1] px-4 py-3 text-start"
                      >
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#E8C36A] text-[#1E160C]">
                          {detail.icon}
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[11px] font-black uppercase tracking-[0.18em] text-white/48">
                            {detail.label}
                          </span>
                          <span
                            className="mt-1 block truncate text-sm font-black text-white"
                            dir={detail.dir}
                          >
                            {detail.value}
                          </span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )} */}
        </div>

        {details.length > 0 && (
          <div className="relative z-10 mx-auto w-full max-w-5xl translate-y-10 rounded-[2rem] border border-white/70 bg-white/78 p-3 shadow-lg backdrop-blur-xl">
            <div className="grid gap-3 sm:grid-cols-3">
              {details.map((detail) => (
                <div
                  key={detail.label}
                  className="flex min-w-0 items-center gap-3 rounded-[1.4rem] bg-white/74 px-4 py-4 text-[#10231D] shadow-sm"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#0A4F39] text-[#FFD85C]">
                    {detail.icon}
                  </span>
                  <span className="min-w-0 text-start">
                    <span className="block text-[11px] font-black uppercase tracking-[0.18em] text-slate-400">
                      {detail.label}
                    </span>
                    <span
                      className="mt-1 block truncate text-sm font-black text-slate-800"
                      dir={detail.dir}
                    >
                      {detail.value}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="pointer-events-none absolute left-8 top-28 hidden h-px w-24 bg-gradient-to-r from-transparent via-[#E8C36A]/70 to-transparent lg:block" />
        <div className="pointer-events-none absolute bottom-28 right-8 hidden h-px w-24 bg-gradient-to-r from-transparent via-[#E8C36A]/70 to-transparent lg:block" />
      </div>
    </section>
  );
}

// Mirrors RestaurantHero's real structure (cover, logo, name, description,
// contact-info card) at the same dimensions so nothing shifts once data loads.
export function RestaurantHeroSkeleton() {
  return (
    <section
      aria-hidden="true"
      className="relative isolate min-h-[620px] overflow-hidden bg-[#101410] sm:min-h-[680px]"
    >
      <div className="absolute inset-0 animate-pulse bg-[linear-gradient(135deg,#111611_0%,#1B1F18_48%,#312414_100%)]" />

      <div className="relative mx-auto flex min-h-[620px] w-full max-w-7xl flex-col px-4 py-5 sm:min-h-[680px] sm:px-8 lg:px-10">
        <div className="flex items-center justify-between gap-3">
          <div className="h-9 w-24 rounded-full bg-white/12" />
          <div className="h-9 w-20 rounded-full bg-white/12" />
        </div>

        <div className="flex flex-1 flex-col items-center justify-center gap-10 py-14 text-center lg:items-start lg:text-start">
          <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-[2.2rem] border border-white/24 bg-white/14 p-2 lg:mx-0 lg:h-40 lg:w-40">
            <div className="h-full w-full rounded-[1.75rem] bg-white/10" />
          </div>

          <div className="mx-auto h-8 w-40 rounded-full bg-white/10 lg:mx-0" />

          <div className="mx-auto h-12 w-3/4 max-w-2xl rounded-2xl bg-white/18 sm:h-16 lg:mx-0" />
          <div className="mx-auto -mt-6 h-5 w-1/2 max-w-md rounded-full bg-white/10 lg:mx-0" />
          <div className="mx-auto -mt-4 h-5 w-2/3 max-w-xl rounded-full bg-white/12 lg:mx-0" />

          <div className="-mt-4 flex justify-center gap-3 lg:justify-start">
            {[1, 2, 3].map((item) => (
              <div key={item} className="h-12 w-12 rounded-2xl bg-white/14" />
            ))}
          </div>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-5xl translate-y-10 rounded-[2rem] border border-white/70 bg-white/78 p-3">
          <div className="grid gap-3 sm:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="flex min-w-0 items-center gap-3 rounded-[1.4rem] bg-white/74 px-4 py-4"
              >
                <div className="h-11 w-11 shrink-0 rounded-2xl bg-[#0A4F39]/20" />
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="h-2.5 w-1/2 rounded-full bg-slate-300/70" />
                  <div className="h-3.5 w-3/4 rounded-full bg-slate-300/50" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function getRestaurantStatus(restaurant: PublicRestaurant, isRtl: boolean) {
  const statusSource = restaurant as PublicRestaurant & {
    isOpen?: boolean;
    is_open?: boolean;
    status?: string | null;
  };
  const explicitOpen = statusSource.isOpen ?? statusSource.is_open;

  if (typeof explicitOpen === "boolean") {
    return {
      isOpen: explicitOpen,
      label: explicitOpen
        ? isRtl
          ? "مفتوح"
          : "Open"
        : isRtl
          ? "مغلق"
          : "Closed",
    };
  }

  const rawStatus =
    `${statusSource.status ?? ""} ${restaurant.workingHours ?? ""}`.toLowerCase();
  const isClosed =
    rawStatus.includes("closed") ||
    rawStatus.includes("close") ||
    rawStatus.includes("مغلق") ||
    rawStatus.includes("inactive") ||
    rawStatus.includes("maintenance");

  return {
    isOpen: !isClosed,
    label: !isClosed ? (isRtl ? "مفتوح" : "Open") : isRtl ? "مغلق" : "Closed",
  };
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
          icon: <Phone size={20} />,
        }
      : null,
    restaurant.instagram
      ? {
          label: "Instagram",
          ariaLabel: isRtl ? "افتح إنستغرام" : "Open Instagram",
          href: socialUrl("https://instagram.com/", restaurant.instagram),
          icon: <AtSign size={20} />,
          external: true,
        }
      : null,
    restaurant.facebook
      ? {
          label: "Facebook",
          ariaLabel: isRtl ? "افتح فيسبوك" : "Open Facebook",
          href: socialUrl("https://facebook.com/", restaurant.facebook),
          icon: <Globe2 size={20} />,
          external: true,
        }
      : null,
    restaurant.tiktok
      ? {
          label: "TikTok",
          ariaLabel: isRtl ? "افتح تيك توك" : "Open TikTok",
          href: socialUrl("https://tiktok.com/@", restaurant.tiktok),
          icon: <Music2 size={20} />,
          external: true,
        }
      : null,
    restaurant.website
      ? {
          label: isRtl ? "الموقع" : "Website",
          ariaLabel: isRtl ? "افتح موقع المطعم" : "Open restaurant website",
          href: normalizeExternalUrl(restaurant.website),
          icon: <ExternalLink size={20} />,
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
