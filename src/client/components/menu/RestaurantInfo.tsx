import { AtSign, Clock, ExternalLink, Globe, MapPin, Phone } from "lucide-react";
import type { MenuLang, PublicRestaurant } from "@/client/types/menu";

interface RestaurantInfoProps {
  restaurant: PublicRestaurant;
  lang: MenuLang;
}

export function RestaurantInfo({ restaurant, lang }: RestaurantInfoProps) {
  const isRtl = lang === "ar";
  const description = isRtl ? restaurant.descriptionAr : restaurant.descriptionEn;

  const hasContact =
    restaurant.phone ??
    restaurant.address ??
    restaurant.workingHours ??
    restaurant.instagram ??
    restaurant.facebook ??
    restaurant.tiktok ??
    restaurant.website;

  return (
    <div className="mb-8 rounded-3xl border border-slate-950/5 bg-white p-6 shadow-sm">
      {description && <p className="leading-7 text-slate-600">{description}</p>}

      {hasContact && (
        <div className="mt-5 flex flex-wrap gap-3">
          {restaurant.address && (
            <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700">
              <MapPin size={14} />
              {restaurant.address}
            </span>
          )}

          {restaurant.phone && (
            <a
              href={`tel:${restaurant.phone}`}
              className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-200"
            >
              <Phone size={14} />
              {restaurant.phone}
            </a>
          )}

          {restaurant.workingHours && (
            <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700">
              <Clock size={14} />
              {restaurant.workingHours}
            </span>
          )}

          {restaurant.instagram && (
            <a
              href={`https://instagram.com/${restaurant.instagram.replace(/^@/, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-200"
            >
              <AtSign size={14} />
              {restaurant.instagram}
            </a>
          )}

          {restaurant.facebook && (
            <a
              href={`https://facebook.com/${restaurant.facebook}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-200"
            >
              <Globe size={14} />
              {restaurant.facebook}
            </a>
          )}

          {restaurant.tiktok && (
            <a
              href={`https://tiktok.com/@${restaurant.tiktok.replace(/^@/, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-200"
            >
              <AtSign size={14} />
              {restaurant.tiktok}
            </a>
          )}

          {restaurant.website && (
            <a
              href={restaurant.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-200"
            >
              <ExternalLink size={14} />
              {isRtl ? "الموقع الإلكتروني" : "Website"}
            </a>
          )}
        </div>
      )}
    </div>
  );
}
