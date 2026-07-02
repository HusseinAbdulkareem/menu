import type { MenuLang, PublicRestaurant } from "@/client/types/menu";

interface RestaurantStatusBarProps {
  restaurant: PublicRestaurant;
  lang: MenuLang;
}

const copy = {
  ar: {
    openNow: "مفتوح الآن",
    closed: "مغلق",
    closedToday: "مغلق اليوم",
    opensAt: "يفتح الساعة",
    closesAt: "يغلق الساعة",
    seeYouTomorrow: "نراكم غداً",
  },
  en: {
    openNow: "Open Now",
    closed: "Closed",
    closedToday: "Closed Today",
    opensAt: "Opens at",
    closesAt: "Closes at",
    seeYouTomorrow: "See you tomorrow",
  },
};

// Compact status pill shown right below the hero — driven entirely by the
// live status the backend already computed (restaurant.isOpen/status/
// nextOpen/nextClose). Never recompute open/closed from workingHours here.
export function RestaurantStatusBar({
  restaurant,
  lang,
}: RestaurantStatusBarProps) {
  const t = copy[lang];
  const { status, isOpen, nextOpen, nextClose } = restaurant;

  const statusLabel =
    status === "OPEN"
      ? t.openNow
      : status === "CLOSED_TODAY"
        ? t.closedToday
        : t.closed;

  const detail: { label: string; time?: string } | null =
    status === "OPEN" && nextClose
      ? { label: t.closesAt, time: nextClose }
      : status === "CLOSED_TODAY"
        ? { label: t.seeYouTomorrow }
        : status === "CLOSED" && nextOpen
          ? { label: t.opensAt, time: nextOpen }
          : null;

  const ariaLabel = [statusLabel, detail?.label, detail?.time]
    .filter(Boolean)
    .join(" — ");

  return (
    <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-8 sm:pt-5 lg:px-10">
      <div className="flex justify-start">
        <div
          role="status"
          aria-label={ariaLabel}
          className="inline-flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3 shadow-sm"
        >
          <span
            aria-hidden="true"
            className={`h-2.5 w-2.5 shrink-0 rounded-full ${
              isOpen ? "bg-emerald-500" : "bg-rose-500"
            }`}
          />
          <div className="flex flex-col gap-0.5">
            <span
              className={`text-sm font-black leading-tight ${
                isOpen ? "text-emerald-700" : "text-rose-700"
              }`}
            >
              {statusLabel}
            </span>
            {detail && (
              <span className="text-xs font-bold leading-tight text-slate-500">
                {detail.label}
                {detail.time && (
                  <>
                    {" "}
                    <span dir="ltr">{detail.time}</span>
                  </>
                )}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Mirrors RestaurantStatusBar's dimensions so the loading skeleton doesn't
// shift once the real status pill mounts.
export function RestaurantStatusBarSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto max-w-7xl px-4 pt-4 sm:px-8 sm:pt-5 lg:px-10"
    >
      <div className="flex justify-start">
        <div className="inline-flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3 shadow-sm">
          <span className="h-2.5 w-2.5 shrink-0 animate-pulse rounded-full bg-slate-200" />
          <div className="flex flex-col gap-1.5">
            <span className="h-3.5 w-24 animate-pulse rounded-full bg-slate-200" />
            <span className="h-3 w-32 animate-pulse rounded-full bg-slate-100" />
          </div>
        </div>
      </div>
    </div>
  );
}
