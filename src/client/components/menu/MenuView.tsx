"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ConfigProvider } from "antd";
import arEG from "antd/locale/ar_EG";
import enUS from "antd/locale/en_US";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import type {
  MenuLang,
  PublicMenuData,
  PublicProduct,
  SelectedProduct,
} from "@/client/types/menu";
import { staggerContainer, viewport } from "@/client/lib/animations";
import type { TabCategory } from "./CategoryTabs";
import { CategoryTabs } from "./CategoryTabs";
import { EmptyState } from "./EmptyState";
import { ProductCard } from "./ProductCard";
import { ProductModal } from "./ProductModal";
import { RestaurantFooter } from "./RestaurantFooter";
import { RestaurantHero } from "./RestaurantHero";
import { RestaurantInfo } from "./RestaurantInfo";
import { SearchBar } from "./SearchBar";

const FEATURED_ID = "__featured__";

interface MenuViewProps {
  data: PublicMenuData;
}

export function MenuView({ data }: MenuViewProps) {
  const { restaurant, categories } = data;
  const defaultLang: MenuLang = restaurant.language === "en" ? "en" : "ar";

  const [lang, setLang] = useState<MenuLang>(defaultLang);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>(() => {
    const hasFeatured = categories.some((c) =>
      c.products.some((p) => p.isFeatured),
    );
    if (hasFeatured) return FEATURED_ID;
    return categories[0]?.id ?? "";
  });
  const [selected, setSelected] = useState<SelectedProduct | null>(null);

  const isRtl = lang === "ar";
  const isSearching = searchQuery.trim().length > 0;

  // Featured products (flat list across all categories)
  const featuredProducts = useMemo(
    () => categories.flatMap((c) => c.products).filter((p) => p.isFeatured),
    [categories],
  );

  const hasFeatured = featuredProducts.length > 0;

  // Build tab list: optional "Featured" virtual tab + real categories
  const tabCategories = useMemo<TabCategory[]>(() => {
    const tabs: TabCategory[] = [];
    if (hasFeatured) {
      tabs.push({ id: FEATURED_ID, nameAr: "المميزة", nameEn: "Featured" });
    }
    for (const cat of categories) {
      tabs.push({ id: cat.id, nameAr: cat.nameAr, nameEn: cat.nameEn });
    }
    return tabs;
  }, [categories, hasFeatured]);

  // All products for search
  const allProducts = useMemo(
    () => categories.flatMap((c) => c.products),
    [categories],
  );

  // Search results — search across all bilingual fields
  const searchResults = useMemo(() => {
    if (!isSearching) return [];
    const q = searchQuery.toLowerCase();
    return allProducts.filter(
      (p) =>
        p.nameAr.toLowerCase().includes(q) ||
        p.nameEn.toLowerCase().includes(q) ||
        (p.descriptionAr ?? "").toLowerCase().includes(q) ||
        (p.descriptionEn ?? "").toLowerCase().includes(q),
    );
  }, [allProducts, searchQuery, isSearching]);

  // Find which category a product belongs to
  const findCategoryForProduct = useCallback(
    (productId: string) =>
      categories.find((c) => c.products.some((p) => p.id === productId)),
    [categories],
  );

  const openProduct = useCallback(
    (product: PublicProduct, catNameAr?: string, catNameEn?: string) => {
      setSelected({
        product,
        categoryNameAr: catNameAr,
        categoryNameEn: catNameEn,
      });
    },
    [],
  );

  // IntersectionObserver for active section tracking
  const observersRef = useRef<IntersectionObserver[]>([]);

  useEffect(() => {
    if (isSearching) return;

    observersRef.current.forEach((o) => o.disconnect());
    observersRef.current = [];

    const sectionIds = [
      ...(hasFeatured ? [FEATURED_ID] : []),
      ...categories.map((c) => c.id),
    ];

    for (const id of sectionIds) {
      const el = document.getElementById(`section-${id}`);
      if (!el) continue;

      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveCategory(id);
        },
        { rootMargin: "-100px 0px -65% 0px", threshold: 0 },
      );

      obs.observe(el);
      observersRef.current.push(obs);
    }

    return () => {
      observersRef.current.forEach((o) => o.disconnect());
    };
  }, [categories, hasFeatured, isSearching]);

  const scrollToCategory = (catId: string) => {
    setActiveCategory(catId);
    const el = document.getElementById(`section-${catId}`);
    if (!el) return;
    const offset = el.getBoundingClientRect().top + window.scrollY - 112;
    window.scrollTo({ top: offset, behavior: "smooth" });
  };

  const allEmpty = categories.length === 0;

  return (
    <ConfigProvider
      direction={isRtl ? "rtl" : "ltr"}
      locale={isRtl ? arEG : enUS}
    >
      <div
        className="min-h-screen bg-slate-50 text-brand-ink"
        dir={isRtl ? "rtl" : "ltr"}
      >
        <RestaurantHero
          restaurant={restaurant}
          lang={lang}
          onLangToggle={() => setLang((l) => (l === "ar" ? "en" : "ar"))}
        />

        {/* Sticky nav bar */}
        <div className="sticky top-0 z-30 border-b border-slate-950/5 bg-white/95 backdrop-blur-xl">
          <div className="mx-auto max-w-3xl">
            <div className="px-4 pt-3 pb-1">
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                lang={lang}
              />
            </div>
            {!isSearching && tabCategories.length > 0 && (
              <CategoryTabs
                categories={tabCategories}
                activeCategory={activeCategory}
                onSelect={scrollToCategory}
                primaryColor={restaurant.primaryColor}
                lang={lang}
              />
            )}
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-4 py-6">
          {/* <RestaurantInfo restaurant={restaurant} lang={lang} /> */}

          {allEmpty ? (
            <EmptyState lang={lang} />
          ) : isSearching ? (
            <div>
              <p className="mb-4 text-sm font-bold text-slate-500">
                {searchResults.length > 0
                  ? isRtl
                    ? `${searchResults.length} نتيجة`
                    : `${searchResults.length} results`
                  : isRtl
                    ? "لا توجد نتائج"
                    : "No results found"}
              </p>
              {searchResults.length > 0 ? (
                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  animate="visible"
                  className="grid gap-4"
                >
                  {searchResults.map((product) => {
                    const cat = findCategoryForProduct(product.id);
                    return (
                      <ProductCard
                        key={product.id}
                        product={product}
                        currency={restaurant.currency}
                        lang={lang}
                        primaryColor={restaurant.primaryColor}
                        onClick={() =>
                          openProduct(product, cat?.nameAr, cat?.nameEn)
                        }
                      />
                    );
                  })}
                </motion.div>
              ) : (
                <EmptyState
                  lang={lang}
                  message={
                    isRtl
                      ? "لا توجد أطباق تطابق بحثك"
                      : "No dishes match your search"
                  }
                />
              )}
            </div>
          ) : (
            <>
              {/* Featured section */}
              {hasFeatured && (
                <section
                  id={`section-${FEATURED_ID}`}
                  className="mb-10 scroll-mt-28"
                  aria-label={isRtl ? "المميزة" : "Featured"}
                >
                  <div className="mb-5 flex items-center gap-2">
                    <Star
                      size={20}
                      fill={restaurant.primaryColor}
                      style={{ color: restaurant.primaryColor }}
                    />
                    <h2 className="text-2xl font-black text-brand-ink">
                      {isRtl ? "المميزة" : "Featured"}
                    </h2>
                  </div>
                  <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewport}
                    className="grid gap-4"
                  >
                    {featuredProducts.map((product) => {
                      const cat = findCategoryForProduct(product.id);
                      return (
                        <ProductCard
                          key={product.id}
                          product={product}
                          currency={restaurant.currency}
                          lang={lang}
                          primaryColor={restaurant.primaryColor}
                          onClick={() =>
                            openProduct(product, cat?.nameAr, cat?.nameEn)
                          }
                        />
                      );
                    })}
                  </motion.div>
                </section>
              )}

              {/* Category sections */}
              {categories.map((cat) => (
                <section
                  key={cat.id}
                  id={`section-${cat.id}`}
                  className="mb-10 scroll-mt-28"
                  aria-label={isRtl ? cat.nameAr : cat.nameEn}
                >
                  <h2 className="mb-5 text-2xl font-black text-brand-ink">
                    {isRtl ? cat.nameAr : cat.nameEn}
                  </h2>
                  {cat.products.length > 0 ? (
                    <motion.div
                      variants={staggerContainer}
                      initial="hidden"
                      whileInView="visible"
                      viewport={viewport}
                      className="grid gap-4"
                    >
                      {cat.products.map((product) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          currency={restaurant.currency}
                          lang={lang}
                          primaryColor={restaurant.primaryColor}
                          onClick={() =>
                            openProduct(product, cat.nameAr, cat.nameEn)
                          }
                        />
                      ))}
                    </motion.div>
                  ) : (
                    <EmptyState lang={lang} />
                  )}
                </section>
              ))}
            </>
          )}
        </div>

        <RestaurantFooter lang={lang} />

        <ProductModal
          selected={selected}
          currency={restaurant.currency}
          lang={lang}
          primaryColor={restaurant.primaryColor}
          onClose={() => setSelected(null)}
        />
      </div>
    </ConfigProvider>
  );
}
