const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

/**
 * Fire-and-forget visit ping for the public menu. Callers must not await
 * this — it never throws, never surfaces an error, and never retries.
 * A dropped analytics request is not worth interrupting the menu experience.
 */
export function trackMenuVisit(slug: string): void {
  fetch(`${API_URL}/api/public/menu/${encodeURIComponent(slug)}/visit`, {
    method: "POST",
    keepalive: true,
    cache: "no-store",
  }).catch(() => {
    // Silently ignore — analytics failures must never affect the UI.
  });
}
