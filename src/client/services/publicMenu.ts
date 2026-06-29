import type { PublicMenuData } from "@/client/types/menu";

const API_URL = process.env.API_URL ?? "http://localhost:4000";

interface ApiResponse {
  success: boolean;
  data: PublicMenuData;
}

export async function fetchPublicMenu(slug: string): Promise<PublicMenuData | null> {
  const res = await fetch(`${API_URL}/api/public/menu/${encodeURIComponent(slug)}`, {
    cache: "no-store",
  });

  if (res.status === 404) return null;

  if (!res.ok) {
    throw new Error(`Failed to fetch public menu for "${slug}": HTTP ${res.status}`);
  }

  const json = (await res.json()) as ApiResponse;
  return json.data;
}
