import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchPublicMenu } from "@/client/services/publicMenu";
import { MenuView } from "@/client/components/menu/MenuView";

type Props = {
  params: Promise<{ restaurantSlug: string }>;
  searchParams: Promise<{ table?: string }>;
};

export const dynamic = "force-dynamic";

// Deduplicate the fetch so generateMetadata and the page share one network call
const getMenu = cache(fetchPublicMenu);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { restaurantSlug } = await params;
  const menu = await getMenu(restaurantSlug);

  if (!menu) return { title: "Restaurant Not Found" };

  const { restaurant } = menu;
  const title = `${restaurant.nameAr} | ${restaurant.nameEn}`;
  const description = restaurant.descriptionAr ?? restaurant.descriptionEn ?? "";

  return {
    title,
    description,
    openGraph: {
      title: `${title} | MenuFlow`,
      description,
      type: "website",
      siteName: "MenuFlow",
      images: restaurant.coverImage ? [restaurant.coverImage] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | MenuFlow`,
      description,
    },
  };
}

export default async function RestaurantMenuPage({ params, searchParams }: Props) {
  const { restaurantSlug } = await params;
  const { table: tableCode } = await searchParams;
  const menu = await getMenu(restaurantSlug);

  if (!menu) notFound();

  return <MenuView data={menu!} tableCode={tableCode} />;
}
