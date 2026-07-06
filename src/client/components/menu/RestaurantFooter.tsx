"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import {
  AtSign,
  Clock,
  ExternalLink,
  Globe2,
  MapPin,
  Music2,
  Phone,
  Sparkles,
} from "lucide-react";
import type { MenuLang, PublicRestaurant } from "@/client/types/menu";
import { IMAGE_BLUR_DATA_URL } from "@/client/lib/image";
import { useMenuTheme } from "@/client/themes/useMenuTheme";

interface RestaurantFooterProps {
  restaurant: PublicRestaurant;
  lang: MenuLang;
}

export function RestaurantFooter({ restaurant, lang }: RestaurantFooterProps) {
  const theme = useMenuTheme();
  const footer = theme.footer;
  const [logoError, setLogoError] = useState(false);
  const isRtl = lang === "ar";
  const year = new Date().getFullYear();
  const name = isRtl ? restaurant.nameAr : restaurant.nameEn;
  const alternateName = isRtl ? restaurant.nameEn : restaurant.nameAr;
  const description = isRtl
    ? restaurant.descriptionAr || restaurant.descriptionEn
    : restaurant.descriptionEn || restaurant.descriptionAr;
  const labels = {
    address: isRtl ? "العنوان" : "Address",
    call: isRtl ? "اتصال" : "Call",
    contact: isRtl ? "تواصل معنا" : "Contact",
    hours: isRtl ? "ساعات العمل" : "Working Hours",
    info: isRtl ? "معلومات المطعم" : "Restaurant Information",
    powered: isRtl ? "مشغل بواسطة MenuFlow" : "Powered by MenuFlow",
    social: isRtl ? "روابط المطعم" : "Restaurant links",
    visit: isRtl ? "زيارة الموقع" : "Visit website",
  };
  const contactCards = [
    restaurant.address
      ? {
          label: labels.address,
          value: restaurant.address,
          icon: MapPin,
        }
      : null,
    restaurant.phone
      ? {
          label: labels.call,
          value: restaurant.phone,
          icon: Phone,
          href: `tel:${restaurant.phone.replace(/\s/g, "")}`,
          dir: "ltr" as const,
        }
      : null,
    restaurant.website
      ? {
          label: labels.visit,
          value: normalizeExternalUrl(restaurant.website),
          icon: ExternalLink,
          href: normalizeExternalUrl(restaurant.website),
          dir: "ltr" as const,
          external: true,
        }
      : null,
  ].filter(Boolean) as Array<{
    label: string;
    value: string;
    icon: typeof MapPin;
    href?: string;
    dir?: "ltr";
    external?: boolean;
  }>;
  const socialItems = getSocialItems(restaurant, isRtl);

  return (
    <footer className={footer.footerClassName} dir={isRtl ? "rtl" : "ltr"}>
      <div className={footer.containerClassName}>
        <div className={footer.glowPrimaryClassName} />
        <div className={footer.glowSecondaryClassName} />

        <div className={footer.gridClassName}>
          <section
            aria-labelledby="restaurant-footer-title"
            className={footer.infoCardClassName}
          >
            <p className={footer.infoLabelClassName}>{labels.info}</p>

            <div className="flex min-w-0 flex-col gap-5 sm:flex-row sm:items-center">
              <div className={footer.logoFrameClassName}>
                <div className={footer.logoInnerClassName}>
                  {restaurant.logo && !logoError ? (
                    <Image
                      src={restaurant.logo}
                      alt={isRtl ? `شعار ${name}` : `${name} logo`}
                      fill
                      unoptimized
                      loading="lazy"
                      placeholder="blur"
                      blurDataURL={IMAGE_BLUR_DATA_URL}
                      sizes="96px"
                      onError={() => setLogoError(true)}
                      className="object-cover"
                    />
                  ) : (
                    <span className={footer.logoFallbackClassName}>
                      {name.charAt(0)}
                    </span>
                  )}
                </div>
              </div>

              <div className="min-w-0">
                <h2 id="restaurant-footer-title" className={footer.nameClassName}>
                  {name}
                </h2>
                {alternateName && alternateName !== name && (
                  <p
                    className={footer.alternateNameClassName}
                    dir={isRtl ? "ltr" : "rtl"}
                  >
                    {alternateName}
                  </p>
                )}
                {description && (
                  <p className={footer.descriptionClassName}>{description}</p>
                )}
              </div>
            </div>

            {restaurant.workingHours && (
              <div className={footer.hoursCardClassName}>
                <div className="flex min-w-0 items-start gap-3 sm:gap-4">
                  <span className={footer.hoursIconChipClassName}>
                    <Clock size={20} />
                  </span>
                  <span className="min-w-0">
                    <span className={footer.hoursLabelClassName}>
                      {labels.hours}
                    </span>
                    <span className={footer.hoursValueClassName}>
                      {restaurant.workingHours}
                    </span>
                  </span>
                </div>
              </div>
            )}
          </section>

          <section className={footer.sideColumnClassName}>
            {contactCards.length > 0 && (
              <div className={footer.cardClassName}>
                <h3 className={footer.cardHeadingClassName}>{labels.contact}</h3>
                <div className="mt-5 grid gap-3">
                  {contactCards.map((item) => {
                    const Icon = item.icon;
                    const content = (
                      <>
                        <span className={footer.contactIconChipClassName}>
                          <Icon size={18} />
                        </span>
                        <span className="min-w-0 text-start">
                          <span className={footer.contactLabelClassName}>
                            {item.label}
                          </span>
                          <span className={footer.contactValueClassName} dir={item.dir}>
                            {item.value}
                          </span>
                        </span>
                      </>
                    );

                    return item.href ? (
                      <a
                        key={`${item.label}-${item.value}`}
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        aria-label={`${item.label}: ${item.value}`}
                        className={footer.contactLinkClassName}
                      >
                        {content}
                      </a>
                    ) : (
                      <div
                        key={`${item.label}-${item.value}`}
                        className={footer.contactStaticClassName}
                      >
                        {content}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {socialItems.length > 0 && (
              <div className={footer.cardClassName}>
                <h3 className={footer.cardHeadingClassName}>{labels.social}</h3>
                <div className="mt-5 flex flex-wrap gap-3">
                  {socialItems.map(({ label, href, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                      aria-label={label}
                      title={label}
                      className={footer.socialIconButtonClassName}
                    >
                      <Icon size={19} />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </section>
        </div>

        <div className={footer.bottomBarClassName}>
          <Link href="/" className={footer.poweredByLinkClassName}>
            <span className={footer.poweredByIconChipClassName}>
              <Sparkles size={14} />
            </span>
            <span className="min-w-0 break-words">{labels.powered}</span>
          </Link>

          <p className={footer.copyrightClassName}>
            {isRtl
              ? `© ${year} MenuFlow. جميع الحقوق محفوظة.`
              : `© ${year} MenuFlow. All rights reserved.`}
          </p>
        </div>
      </div>
    </footer>
  );
}

// Lightweight stand-in for the footer's overall shape so the loading page
// keeps roughly the same height as the final page (no trailing blank gap).
export function RestaurantFooterSkeleton() {
  return (
    <footer
      aria-hidden="true"
      className="mt-16 overflow-hidden rounded-t-[1.75rem] bg-[#0F1612] sm:mt-20 sm:rounded-t-[2.5rem]"
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-7 sm:py-12 lg:px-10 lg:py-16">
        <div className="grid min-w-0 gap-5 sm:gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div className="animate-pulse rounded-[1.5rem] border border-white/10 bg-white/[0.07] p-4 sm:rounded-[2rem] sm:p-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="h-20 w-20 shrink-0 rounded-[1.4rem] bg-white/10 sm:h-24 sm:w-24 sm:rounded-[1.8rem]" />
              <div className="min-w-0 flex-1 space-y-3">
                <div className="h-7 w-2/3 rounded-full bg-white/12" />
                <div className="h-4 w-1/2 rounded-full bg-white/10" />
                <div className="h-4 w-3/4 rounded-full bg-white/8" />
              </div>
            </div>
          </div>
          <div className="animate-pulse rounded-[1.5rem] border border-white/10 bg-white/[0.07] p-4 sm:rounded-[2rem] sm:p-6">
            <div className="h-5 w-1/3 rounded-full bg-white/12" />
            <div className="mt-5 grid gap-3">
              {[1, 2].map((item) => (
                <div key={item} className="h-14 rounded-2xl bg-white/[0.06]" />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-stretch justify-between gap-5 border-t border-white/10 pt-7 sm:mt-10 sm:flex-row sm:items-center">
          <div className="h-9 w-36 animate-pulse rounded-full bg-white/[0.06]" />
          <div className="h-3 w-40 animate-pulse rounded-full bg-white/10" />
        </div>
      </div>
    </footer>
  );
}

function getSocialItems(restaurant: PublicRestaurant, isRtl: boolean) {
  return [
    restaurant.phone
      ? {
          label: isRtl ? "اتصال بالمطعم" : "Call restaurant",
          href: `tel:${restaurant.phone.replace(/\s/g, "")}`,
          icon: Phone,
        }
      : null,
    restaurant.instagram
      ? {
          label: "Instagram",
          href: socialUrl("https://instagram.com/", restaurant.instagram),
          icon: AtSign,
        }
      : null,
    restaurant.facebook
      ? {
          label: "Facebook",
          href: socialUrl("https://facebook.com/", restaurant.facebook),
          icon: Globe2,
        }
      : null,
    restaurant.tiktok
      ? {
          label: "TikTok",
          href: socialUrl("https://tiktok.com/@", restaurant.tiktok),
          icon: Music2,
        }
      : null,
    restaurant.website
      ? {
          label: isRtl ? "موقع المطعم" : "Restaurant website",
          href: normalizeExternalUrl(restaurant.website),
          icon: ExternalLink,
        }
      : null,
  ].filter(Boolean) as Array<{
    label: string;
    href: string;
    icon: typeof Phone;
  }>;
}

function normalizeExternalUrl(value: string) {
  if (/^https?:\/\//i.test(value)) return value;
  return `https://${value}`;
}

function socialUrl(baseUrl: string, value: string) {
  if (/^https?:\/\//i.test(value)) return value;
  return `${baseUrl}${value.replace(/^@/, "")}`;
}
