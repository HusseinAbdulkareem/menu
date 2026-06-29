import { slugify as libSlugify } from "transliteration";

/**
 * Converts any restaurant name to a URL-safe slug.
 *
 * Strategy:
 *   1. Expand the Arabic definite article "ال" → "al " so it survives transliteration
 *      and produces human-readable "al-" prefixes instead of bare consonants.
 *   2. Delegate to `transliteration`'s slugify, which maps Arabic/Unicode → Latin.
 *   3. Strip any residual non-slug characters (e.g. "~" from ى, "`" from ع).
 *   4. Returns an empty string when nothing transliterable remains — callers must
 *      supply a random fallback for that case.
 *
 * Examples:
 *   "مطعم الريف"       → "mtaam-al-ryf"
 *   "مطعم الذوق الرفيع" → "mtaam-al-dhwq-al-rfyaa"
 *   "Saffron Table"    → "saffron-table"
 *   "al-Fine Dining"   → "al-fine-dining"
 */
export function toSlug(name: string): string {
  const preprocessed = name
    .replace(/ال/g, "al ")
    .replace(/\s+/g, " ")
    .trim();

  const raw = libSlugify(preprocessed, { separator: "-", lowercase: true, trim: true });

  return raw
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Builds a unique slug for a restaurant name.
 *
 * @param name     Restaurant name (Arabic or Latin).
 * @param isTaken  Async predicate — returns true if the candidate slug is already
 *                 in use. Bind the appropriate repository check at the call site.
 */
export async function buildUniqueSlug(
  name: string,
  isTaken: (slug: string) => Promise<boolean>,
): Promise<string> {
  const generated = toSlug(name);
  const base =
    generated.length > 0
      ? generated
      : crypto.randomUUID().replace(/-/g, "").slice(0, 8);

  let slug = base;
  let attempt = 0;

  while (await isTaken(slug)) {
    attempt++;
    slug = `${base}-${attempt}`;
  }

  return slug;
}
