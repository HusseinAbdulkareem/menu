import type {
  PublicProduct,
  PublicProductExtraValue,
  PublicProductOptionValue,
} from "@/client/types/menu";

export interface DisplaySizeRow {
  id: string;
  nameAr: string;
  nameEn: string;
  price: number;
}

export interface DisplayExtraRow {
  id: string;
  nameAr: string;
  nameEn: string;
  price: number;
}

export function parseMoney(value: string | number | null | undefined) {
  if (typeof value === "number") return Number.isFinite(value) ? value : 0;
  if (!value) return 0;

  const parsed = Number(String(value).replace(/,/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
}

export function formatMoney(value: number, currency: string) {
  return `${new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(value)} ${currency}`;
}

function getValuePrice(
  value: PublicProductOptionValue | PublicProductExtraValue,
) {
  return parseMoney(
    value.priceAdjustment ??
      value.priceDelta ??
      value.additionalPrice ??
      value.extraPrice ??
      value.price,
  );
}

function sortByOrder<T extends { sortOrder?: number | null }>(items: T[]) {
  return [...items].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
}

// Sizes are display-only. The stored priceAdjustment value is the final display
// price for that size, not a delta from the product base price.
export function getProductSizes(product: PublicProduct): DisplaySizeRow[] {
  const groups = sortByOrder(product.optionGroups ?? []).filter(
    (group) => Array.isArray(group.values) && group.values.length > 0,
  );

  return groups.flatMap((group) =>
    sortByOrder(group.values).map((value) => ({
      id: value.id,
      nameAr: value.nameAr,
      nameEn: value.nameEn,
      price: getValuePrice(value),
    })),
  );
}

export function getProductExtras(product: PublicProduct): DisplayExtraRow[] {
  const rawGroups = product.extraGroups ?? product.extrasGroups ?? [];
  // The API nests extra values under "extras"; "values" is tolerated too.
  const groups = sortByOrder(rawGroups)
    .map((group) => ({ ...group, values: group.values ?? group.extras ?? [] }))
    .filter((group) => group.values.length > 0);

  return groups.flatMap((group) =>
    sortByOrder(group.values).map((value) => ({
      id: value.id,
      nameAr: value.nameAr,
      nameEn: value.nameEn,
      price: getValuePrice(value),
    })),
  );
}
