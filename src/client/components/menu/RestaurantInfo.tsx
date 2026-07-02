import {
  AtSign,
  Clock,
  ExternalLink,
  Globe2,
  MapPin,
  Music2,
  Phone,
} from "lucide-react";
import type { MenuLang, PublicRestaurant } from "@/client/types/menu";

interface RestaurantInfoProps {
  restaurant: PublicRestaurant;
  lang: MenuLang;
}

export function RestaurantInfo({ restaurant, lang }: RestaurantInfoProps) {
  const isRtl = lang === "ar";
  const description = isRtl
    ? restaurant.descriptionAr
    : restaurant.descriptionEn;
  const labels = {
    info: isRtl ? "معلومات المطعم" : "Restaurant Info",
    phone: isRtl ? "الهاتف" : "Phone",
    address: isRtl ? "العنوان" : "Address",
    website: isRtl ? "الموقع" : "Website",
    visitWebsite: isRtl ? "زيارة الموقع" : "Visit website",
    instagram: isRtl ? "إنستغرام" : "Instagram",
    facebook: isRtl ? "فيسبوك" : "Facebook",
    tiktok: isRtl ? "تيك توك" : "TikTok",
    hours: isRtl ? "الأوقات" : "Hours",
  };

  const hasContact =
    restaurant.phone ??
    restaurant.address ??
    restaurant.workingHours ??
    restaurant.instagram ??
    restaurant.facebook ??
    restaurant.tiktok ??
    restaurant.website;

  const chipClass =
    "group flex min-h-[72px] items-center gap-4 rounded-2xl border border-white/70 bg-white/70 px-5 py-4 text-sm font-black text-slate-800 shadow-[0_14px_40px_rgba(15,23,42,0.08)] backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-amber-300/70 hover:bg-white hover:shadow-[0_18px_46px_rgba(15,23,42,0.12)]";
  const iconClass =
    "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1B1B1D] to-[#0F0F10] text-[#E8C36A] shadow-[0_10px_26px_rgba(15,15,16,0.22)]";

  return (
    <section className="relative mb-10 overflow-hidden rounded-[2rem] border border-white/70 bg-white/65 p-5 shadow-[0_28px_90px_rgba(15,23,42,0.13)] backdrop-blur-2xl sm:p-7">
      <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(232,195,106,0.22)_0%,rgba(232,195,106,0)_68%)]" />
      <div className="pointer-events-none absolute -bottom-24 left-8 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(15,15,16,0.08)_0%,rgba(15,15,16,0)_70%)]" />

      <div className="relative">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-amber-300/70 to-transparent" />
          <p className="text-xs font-black uppercase tracking-[0.28em] text-slate-500">
            {labels.info}
          </p>
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-amber-300/70 to-transparent" />
        </div>

        {description && (
          <p className="mx-auto max-w-2xl text-center text-base font-semibold leading-8 text-slate-600">
            {description}
          </p>
        )}

        {hasContact && (
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {restaurant.phone && (
              <a href={`tel:${restaurant.phone}`} className={chipClass}>
                <span className={iconClass}>
                  <Phone size={19} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] uppercase tracking-[0.2em] text-slate-400">
                    {labels.phone}
                  </span>
                  <span className="mt-1 block truncate" dir="ltr">
                    {restaurant.phone}
                  </span>
                </span>
              </a>
            )}

            {restaurant.address && (
              <span className={chipClass}>
                <span className={iconClass}>
                  <MapPin size={19} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] uppercase tracking-[0.2em] text-slate-400">
                    {labels.address}
                  </span>
                  <span className="mt-1 block truncate">
                    {restaurant.address}
                  </span>
                </span>
              </span>
            )}

            {restaurant.website && (
              <a
                href={restaurant.website}
                target="_blank"
                rel="noopener noreferrer"
                className={chipClass}
              >
                <span className={iconClass}>
                  <ExternalLink size={19} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] uppercase tracking-[0.2em] text-slate-400">
                    {labels.website}
                  </span>
                  <span className="mt-1 block truncate">
                    {labels.visitWebsite}
                  </span>
                </span>
              </a>
            )}

            {restaurant.instagram && (
              <a
                href={`https://instagram.com/${restaurant.instagram.replace(/^@/, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className={chipClass}
              >
                <span className={iconClass}>
                  <AtSign size={19} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] uppercase tracking-[0.2em] text-slate-400">
                    {labels.instagram}
                  </span>
                  <span className="mt-1 block truncate" dir="ltr">
                    {restaurant.instagram}
                  </span>
                </span>
              </a>
            )}

            {restaurant.facebook && (
              <a
                href={`https://facebook.com/${restaurant.facebook}`}
                target="_blank"
                rel="noopener noreferrer"
                className={chipClass}
              >
                <span className={iconClass}>
                  <Globe2 size={19} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] uppercase tracking-[0.2em] text-slate-400">
                    {labels.facebook}
                  </span>
                  <span className="mt-1 block truncate" dir="ltr">
                    {restaurant.facebook}
                  </span>
                </span>
              </a>
            )}

            {restaurant.tiktok && (
              <a
                href={`https://tiktok.com/@${restaurant.tiktok.replace(/^@/, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className={chipClass}
              >
                <span className={iconClass}>
                  <Music2 size={19} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] uppercase tracking-[0.2em] text-slate-400">
                    {labels.tiktok}
                  </span>
                  <span className="mt-1 block truncate" dir="ltr">
                    {restaurant.tiktok}
                  </span>
                </span>
              </a>
            )}

            {restaurant.workingHours && (
              <span className={chipClass}>
                <span className={iconClass}>
                  <Clock size={19} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] uppercase tracking-[0.2em] text-slate-400">
                    {labels.hours}
                  </span>
                  <span className="mt-1 block truncate">
                    {restaurant.workingHours}
                  </span>
                </span>
              </span>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
