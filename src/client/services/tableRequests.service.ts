const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export type TableRequestType = "waiter" | "water" | "bill" | "help";

interface SendTableRequestParams {
  restaurantSlug: string;
  tableCode: string;
  type: TableRequestType;
}

/**
 * Sends a table assistance request (waiter/water/bill/help) for an
 * unauthenticated customer. Throws on any non-2xx response or network
 * failure — callers are expected to catch and show an error toast.
 */
export async function sendTableRequest({
  restaurantSlug,
  tableCode,
  type,
}: SendTableRequestParams): Promise<void> {
  const res = await fetch(`${API_URL}/api/public/table-requests`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    cache: "no-store",
    body: JSON.stringify({ restaurantSlug, tableCode, type }),
  });

  if (!res.ok) {
    throw new Error(`Failed to send table request: ${res.status}`);
  }
}
