/**
 * One-time migration: fix restaurants whose slugs are generic fallback values
 * ("restaurant", "restaurant-1", "restaurant-2", ...) by regenerating them
 * from the current nameAr / nameEn using the new transliteration-based toSlug().
 *
 * Run with:
 *   npx tsx scripts/fix-restaurant-slugs.ts
 */

import { PrismaClient } from "@prisma/client";
import { toSlug } from "../src/utils/slug";

const prisma = new PrismaClient();

interface RestaurantRow {
  id: string;
  slug: string;
  nameAr: string;
  nameEn: string;
}

async function isSlugTaken(slug: string, excludeId: string): Promise<boolean> {
  const row = await prisma.restaurant.findFirst({
    where: { slug, id: { not: excludeId } },
    select: { id: true },
  });
  return row !== null;
}

async function buildUniqueSlug(name: string, excludeId: string): Promise<string> {
  const generated = toSlug(name);
  const base =
    generated.length > 0
      ? generated
      : crypto.randomUUID().replace(/-/g, "").slice(0, 8);

  let slug = base;
  let attempt = 0;
  while (await isSlugTaken(slug, excludeId)) {
    attempt++;
    slug = `${base}-${attempt}`;
  }
  return slug;
}

async function main() {
  // PostgreSQL regex filter: matches "restaurant" or "restaurant-<digits>"
  const affected = await prisma.$queryRaw<RestaurantRow[]>`
    SELECT id, slug, "nameAr", "nameEn"
    FROM restaurants
    WHERE slug ~ '^restaurant(-[0-9]+)?$'
    ORDER BY "createdAt" ASC
  `;

  if (affected.length === 0) {
    console.log("No restaurants with fallback slugs found. Nothing to do.");
    return;
  }

  console.log(`Found ${affected.length} restaurant(s) with fallback slug(s):\n`);

  for (const r of affected) {
    const sourceName = r.nameAr || r.nameEn || "";
    const newSlug = await buildUniqueSlug(sourceName, r.id);

    console.log(`  [${r.id}]`);
    console.log(`    name:     ${sourceName || "(empty)"}`);
    console.log(`    old slug: ${r.slug}`);
    console.log(`    new slug: ${newSlug}`);

    await prisma.restaurant.update({
      where: { id: r.id },
      data: { slug: newSlug },
    });

    console.log(`    ✓ updated\n`);
  }

  console.log(`Migration complete. ${affected.length} slug(s) updated.`);
}

main()
  .catch((err) => {
    console.error("Migration failed:", err);
    process.exit(1);
  })
  .finally(() => void prisma.$disconnect());
