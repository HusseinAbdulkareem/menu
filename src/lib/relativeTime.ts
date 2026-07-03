import type { Lang } from "@/store/useLangStore";

const ar = {
  now: "الآن",
  minuteAgo: "قبل دقيقة",
  minutesAgo: (n: number) => `قبل ${n} دقائق`,
  hourAgo: "قبل ساعة",
  hoursAgo: (n: number) => `قبل ${n} ساعات`,
  dayAgo: "قبل يوم",
  daysAgo: (n: number) => `قبل ${n} أيام`,
};

const en = {
  now: "now",
  minuteAgo: "1 minute ago",
  minutesAgo: (n: number) => `${n} minutes ago`,
  hourAgo: "1 hour ago",
  hoursAgo: (n: number) => `${n} hours ago`,
  dayAgo: "1 day ago",
  daysAgo: (n: number) => `${n} days ago`,
};

export function formatRelativeTime(iso: string, lang: Lang): string {
  const dict = lang === "ar" ? ar : en;
  const diffMs = Date.now() - new Date(iso).getTime();
  const minutes = Math.floor(diffMs / 60_000);

  if (minutes < 1) return dict.now;
  if (minutes < 2) return dict.minuteAgo;
  if (minutes < 60) return dict.minutesAgo(minutes);

  const hours = Math.floor(minutes / 60);
  if (hours < 2) return dict.hourAgo;
  if (hours < 24) return dict.hoursAgo(hours);

  const days = Math.floor(hours / 24);
  if (days < 2) return dict.dayAgo;
  return dict.daysAgo(days);
}
