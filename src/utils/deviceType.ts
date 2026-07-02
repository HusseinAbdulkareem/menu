import type { DeviceType } from "@prisma/client";

const TABLET_PATTERN = /ipad|tablet|playbook|silk|kindle/i;
const MOBILE_PATTERN = /mobile|iphone|ipod|blackberry|iemobile|opera mini|windows phone/i;
const DESKTOP_PATTERN = /windows nt|macintosh|x11|linux/i;

/**
 * Lightweight user-agent sniffing — good enough to bucket visits without
 * pulling in a full UA-parsing dependency.
 */
export function detectDeviceType(userAgent?: string | null): DeviceType {
  if (!userAgent) return "unknown";

  const ua = userAgent.toLowerCase();

  if (TABLET_PATTERN.test(ua)) return "tablet";
  if (MOBILE_PATTERN.test(ua)) return "mobile";
  // Bare "Android" (no "Mobile" token) is Google's own signal for tablets.
  if (/android/.test(ua)) return "tablet";
  if (DESKTOP_PATTERN.test(ua)) return "desktop";

  return "unknown";
}
