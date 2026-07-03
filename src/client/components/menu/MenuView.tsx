"use client";

import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { ConfigProvider } from "antd";
import arEG from "antd/locale/ar_EG";
import enUS from "antd/locale/en_US";
import {
  Grid2X2,
  PackageOpen,
  Search,
  UtensilsCrossed,
  X,
} from "lucide-react";
import type { MenuLang, PublicMenuData, PublicProduct } from "@/client/types/menu";
import { trackMenuVisit } from "@/client/services/analytics.service";
import type { TabCategory } from "./CategoryTabs";
import { EmptyState } from "./EmptyState";
import { ProductCard } from "./ProductCard";
import { RestaurantFooter } from "./RestaurantFooter";
import { RestaurantHero } from "./RestaurantHero";

const DARK_GREEN = "#064B35";

interface MenuViewProps {
  data: PublicMenuData;
}

export function MenuView({ data }: MenuViewProps) {
  const { restaurant, categories } = data;
  const defaultLang: MenuLang = restaurant.language === "en" ? "en" : "ar";

  const [lang, setLang] = useState<MenuLang>(defaultLang);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const categoryNavRef = useRef<HTMLDivElement>(null);
  const hasTrackedVisitRef = useRef(false);
  const deferredSearchQuery = useDeferredValue(searchQuery);

  const isRtl = lang === "ar";
  const isSearching = searchQuery.trim().length > 0;
  const activeSearchQuery = deferredSearchQuery.trim();
  const restaurantName = isRtl ? restaurant.nameAr : restaurant.nameEn;

  const allProducts = useMemo(
    () => categories.flatMap((c) => c.products),
    [categories],
  );

  const chefChoiceProducts = useMemo(
    () => allProducts.filter((p) => p.featuredType === "chef_choice"),
    [allProducts],
  );

  const mostOrderedProducts = useMemo(
    () => allProducts.filter((p) => p.featuredType === "most_ordered"),
    [allProducts],
  );

  const tabCategories = useMemo<TabCategory[]>(() => {
    const tabs: TabCategory[] = [{ id: "all", nameAr: "الكل", nameEn: "All" }];
    for (const cat of categories) {
      tabs.push({ id: cat.id, nameAr: cat.nameAr, nameEn: cat.nameEn });
    }
    return tabs;
  }, [categories]);

  // The active tab now filters the menu instead of scrolling to a section:
  // "all" keeps the full multi-section browse, anything else narrows the
  // page down to a single category.
  const selectedCategory = useMemo(() => {
    if (activeCategory === "all") return null;
    const cat = categories.find((c) => c.id === activeCategory);
    return {
      products: cat?.products ?? [],
      title: cat ? (isRtl ? cat.nameAr : cat.nameEn) : "",
      description: isRtl
        ? "اختر الطبق المناسب من هذا القسم."
        : "Choose your favorite dish from this section.",
    };
  }, [activeCategory, categories, isRtl]);

  // Search is scoped to whatever category is currently selected.
  const searchScopeProducts = selectedCategory
    ? selectedCategory.products
    : allProducts;

  const searchResults = useMemo(() => {
    if (!activeSearchQuery) return [];
    const q = activeSearchQuery.toLowerCase();
    return searchScopeProducts.filter(
      (p) =>
        p.nameAr.toLowerCase().includes(q) ||
        p.nameEn.toLowerCase().includes(q) ||
        (p.descriptionAr ?? "").toLowerCase().includes(q) ||
        (p.descriptionEn ?? "").toLowerCase().includes(q),
    );
  }, [activeSearchQuery, searchScopeProducts]);

  // Register exactly one visit per page load, once the menu has actually
  // rendered (i.e. the restaurant was found and data loaded successfully).
  // The ref guard stops React Strict Mode's mount->cleanup->mount cycle
  // (and any other re-render) from firing a second request.
  useEffect(() => {
    if (hasTrackedVisitRef.current) return;
    hasTrackedVisitRef.current = true;
    trackMenuVisit(restaurant.slug);
  }, [restaurant.slug]);

  useEffect(() => {
    const activeEl = categoryNavRef.current?.querySelector(
      `[data-cat-id="${activeCategory}"]`,
    ) as HTMLElement | null;

    activeEl?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [activeCategory]);

  const selectCategory = (catId: string) => {
    setActiveCategory(catId);
  };

  const allEmpty = categories.length === 0 || allProducts.length === 0;

  return (
    <ConfigProvider
      direction={isRtl ? "rtl" : "ltr"}
      locale={isRtl ? arEG : enUS}
    >
      <div
        className="min-h-screen bg-[#F5F6F8] text-[#10231D]"
        dir={isRtl ? "rtl" : "ltr"}
      >
        <div className="mx-auto min-h-screen w-full overflow-hidden bg-[#F5F6F8]">
          <RestaurantHero
            restaurant={restaurant}
            lang={lang}
            onLangToggle={() => setLang((l) => (l === "ar" ? "en" : "ar"))}
          />

          <section className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
            <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="text-start">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-[#B5540A]">
                  {isRtl ? "استكشف قائمتنا" : "Explore Our Menu"}
                </p>
                <h2 className="mt-2 text-2xl font-black tracking-tight text-[#151B18]">
                  {restaurantName}
                </h2>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-bold text-slate-500">
                  <Grid2X2 size={13} />
                  {isRtl ? "تصفح الأصناف واختر المفضل" : "Browse categories and favorites"}
                </p>
              </div>
              <SearchField
                value={searchQuery}
                onChange={setSearchQuery}
                isRtl={isRtl}
                className="md:w-[min(340px,34vw)]"
              />
            </header>

            {tabCategories.length > 0 && (
              <nav
                aria-label={isRtl ? "تصنيفات القائمة" : "Menu categories"}
                className="sticky top-0 z-40 -mx-4 mt-5 border-y border-slate-200/80 bg-[#F5F6F8]/95 py-3 backdrop-blur-xl sm:-mx-6 lg:-mx-8"
              >
                <div
                  className="w-full overflow-x-auto scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
                  ref={categoryNavRef}
                >
                  <div className="flex w-max min-w-full snap-x snap-mandatory gap-2 px-4 py-1 sm:px-6 lg:px-8">
                    {tabCategories.map((cat) => {
                      const isActive = activeCategory === cat.id;
                      const label = isRtl ? cat.nameAr : cat.nameEn;

                      return (
                        <button
                          key={cat.id}
                          type="button"
                          data-cat-id={cat.id}
                          onClick={() => selectCategory(cat.id)}
                          aria-current={isActive ? "true" : undefined}
                          className={`shrink-0 snap-center rounded-full border px-4 py-2 text-xs font-black outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-[#B5540A] focus-visible:ring-offset-2 sm:px-5 ${
                            isActive
                              ? "border-[#B5540A] bg-[#B5540A] text-white shadow-sm"
                              : "border-slate-200 bg-white text-slate-600 hover:border-[#B5540A]/25 hover:text-[#B5540A]"
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </nav>
            )}
          </section>

          <main className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
            {allEmpty ? (
              <EmptyState
                icon={UtensilsCrossed}
                title={isRtl ? "لا توجد أطباق بعد" : "No dishes yet"}
                description={
                  isRtl
                    ? "لم يقم هذا المطعم بإضافة أي أصناف إلى القائمة حتى الآن. يرجى العودة لاحقاً."
                    : "This restaurant hasn't added any dishes to the menu yet. Please check back soon."
                }
              />
            ) : isSearching ? (
              <section>
                <SectionTitle
                  title={
                    searchResults.length > 0
                      ? isRtl
                        ? `${searchResults.length} نتيجة`
                        : `${searchResults.length} results`
                      : isRtl
                        ? "لا توجد نتائج"
                        : "No results found"
                  }
                  description={
                    selectedCategory
                      ? isRtl
                        ? `نتائج البحث عن "${activeSearchQuery || searchQuery}" ضمن ${selectedCategory.title}.`
                        : `Search results for "${activeSearchQuery || searchQuery}" in ${selectedCategory.title}.`
                      : isRtl
                        ? `نتائج البحث عن "${activeSearchQuery || searchQuery}".`
                        : `Search results for "${activeSearchQuery || searchQuery}".`
                  }
                />
                {searchResults.length > 0 ? (
                  <ProductGrid
                    products={searchResults}
                    currency={restaurant.currency}
                    lang={lang}
                    primaryColor={restaurant.primaryColor || DARK_GREEN}
                  />
                ) : (
                  <EmptyState
                    title={isRtl ? "ما لقينا نتائج" : "No matching dishes"}
                    description={
                      isRtl
                        ? `لم نجد أطباقاً تطابق "${activeSearchQuery || searchQuery}". جرّب كلمة أخرى أو امسح البحث.`
                        : `We couldn't find dishes matching "${activeSearchQuery || searchQuery}". Try another word or clear the search.`
                    }
                    action={{
                      label: isRtl ? "مسح البحث" : "Clear search",
                      onClick: () => setSearchQuery(""),
                    }}
                  />
                )}
              </section>
            ) : selectedCategory ? (
              <section>
                <SectionTitle
                  title={selectedCategory.title}
                  description={selectedCategory.description}
                />
                {selectedCategory.products.length > 0 ? (
                  <ProductGrid
                    products={selectedCategory.products}
                    currency={restaurant.currency}
                    lang={lang}
                    primaryColor={restaurant.primaryColor || DARK_GREEN}
                  />
                ) : (
                  <EmptyState
                    icon={PackageOpen}
                    title={isRtl ? "هذا القسم فارغ حالياً" : "This category is empty"}
                    description={
                      isRtl
                        ? "لا توجد أطباق في هذا القسم في الوقت الحالي. جرّب قسماً آخر."
                        : "There are no dishes in this category right now. Try another category."
                    }
                    action={{
                      label: isRtl ? "عرض كل الأصناف" : "Browse all categories",
                      onClick: () => selectCategory("all"),
                    }}
                  />
                )}
              </section>
            ) : (
              <div>
                {chefChoiceProducts.length > 0 && (
                  <section
                    className="rounded-xl bg-transparent"
                    aria-label={isRtl ? "اختيار الشيف" : "Chef Choice"}
                  >
                    <SectionTitle
                      title={isRtl ? "اختيار الشيف" : "Chef Choice"}
                      description={
                        isRtl
                          ? "أطباق يرشحها الشيف لتجربة مميزة."
                          : "Chef-recommended dishes for a polished table."
                      }
                    />
                    <ProductGrid
                      products={chefChoiceProducts}
                      currency={restaurant.currency}
                      lang={lang}
                      primaryColor={restaurant.primaryColor || DARK_GREEN}
                    />
                  </section>
                )}

                {mostOrderedProducts.length > 0 && (
                  <section
                    className={chefChoiceProducts.length > 0 ? "mt-8" : ""}
                    aria-label={isRtl ? "الأكثر طلباً" : "Most Ordered"}
                  >
                    <SectionTitle
                      title={isRtl ? "الأكثر طلباً" : "Most Ordered"}
                      description={
                        isRtl
                          ? "الأطباق المفضلة لدى ضيوفنا."
                          : "The dishes guests keep coming back for."
                      }
                    />
                    <ProductGrid
                      products={mostOrderedProducts}
                      currency={restaurant.currency}
                      lang={lang}
                      primaryColor={restaurant.primaryColor || DARK_GREEN}
                    />
                  </section>
                )}

                <section
                  className={
                    chefChoiceProducts.length > 0 || mostOrderedProducts.length > 0
                      ? "mt-9"
                      : ""
                  }
                  aria-label={isRtl ? "كل التصنيفات" : "All Categories"}
                >
                  <SectionTitle
                    title={isRtl ? "كل التصنيفات" : "All Categories"}
                    description={
                      isRtl
                        ? "تصفح القائمة حسب التصنيف."
                        : "Browse the full menu by category."
                    }
                  />
                </section>

                {categories.map((cat, index) => (
                  <section
                    key={cat.id}
                    className={index === 0 ? "mt-5" : "mt-9"}
                    aria-label={isRtl ? cat.nameAr : cat.nameEn}
                  >
                    <SectionTitle
                      title={isRtl ? cat.nameAr : cat.nameEn}
                      description={
                        isRtl
                          ? "اختر الطبق المناسب من هذا القسم."
                          : "Choose your favorite dish from this section."
                      }
                    />
                    {cat.products.length > 0 ? (
                      <ProductGrid
                        products={cat.products}
                        currency={restaurant.currency}
                        lang={lang}
                        primaryColor={restaurant.primaryColor || DARK_GREEN}
                      />
                    ) : (
                      <EmptyState
                        icon={PackageOpen}
                        title={
                          isRtl ? "هذا القسم فارغ حالياً" : "This category is empty"
                        }
                        description={
                          isRtl
                            ? "لم تتم إضافة أطباق إلى هذا القسم بعد."
                            : "No dishes have been added to this category yet."
                        }
                      />
                    )}
                  </section>
                ))}
              </div>
            )}
          </main>

          {!allEmpty && (
            <TastingMenuBanner
              lang={lang}
              currency={restaurant.currency}
              primaryColor={restaurant.primaryColor || DARK_GREEN}
            />
          )}

          <RestaurantFooter restaurant={restaurant} lang={lang} />
        </div>
      </div>
    </ConfigProvider>
  );
}

function SearchField({
  value,
  onChange,
  isRtl,
  className = "",
}: {
  value: string;
  onChange: (value: string) => void;
  isRtl: boolean;
  className?: string;
}) {
  return (
    <label className={`group relative block ${className}`}>
      <span
        className={`pointer-events-none absolute top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-[#0A4F39] text-[#FFD85C] ${
          isRtl ? "right-1.5" : "left-1.5"
        }`}
      >
        <Search size={18} strokeWidth={2.5} />
      </span>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={
          isRtl
            ? "ابحث عن طبق، مكون، أو نكهة..."
            : "Search dishes, ingredients, flavors..."
        }
        dir={isRtl ? "rtl" : "ltr"}
        aria-label={isRtl ? "البحث في القائمة" : "Search menu"}
        className={`relative h-[52px] w-full rounded-full border border-slate-200 bg-white py-3 text-sm font-black text-[#10231D] outline-none transition-colors duration-150 placeholder:text-slate-400 focus:border-[#0A4F39]/40 ${
          isRtl ? "pl-14 pr-14 text-right" : "pl-14 pr-14 text-left"
        }`}
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          className={`absolute top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-slate-100 text-slate-500 transition-colors duration-150 hover:bg-[#0A4F39] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4F39] focus-visible:ring-offset-2 ${
            isRtl ? "left-2" : "right-2"
          }`}
          aria-label={isRtl ? "مسح البحث" : "Clear search"}
        >
          <X size={16} />
        </button>
      )}
    </label>
  );
}

function SectionTitle({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="mb-4 text-start md:mb-5">
      <div className="mb-2 flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-[#B5540A]" />
        <span className="h-px w-10 bg-[#B5540A]/50" />
      </div>
      <h2
        aria-live="polite"
        className="text-xl font-black leading-tight tracking-tight text-[#151B18] md:text-2xl"
      >
        {title}
      </h2>
      <p className="mt-2 max-w-2xl text-xs font-semibold leading-6 text-slate-500 md:text-sm">
        {description}
      </p>
    </div>
  );
}

function ProductGrid({
  products,
  currency,
  lang,
  primaryColor,
}: {
  products: PublicProduct[];
  currency: string;
  lang: MenuLang;
  primaryColor: string;
}) {
  if (products.length === 0) {
    const isRtl = lang === "ar";
    return (
      <EmptyState
        icon={UtensilsCrossed}
        title={isRtl ? "لا توجد أطباق بعد" : "No dishes yet"}
        description={
          isRtl
            ? "لا توجد أطباق متاحة هنا حالياً."
            : "There are no dishes available here right now."
        }
      />
    );
  }

  return (
    <div className="grid grid-cols-2 items-stretch gap-4 md:grid-cols-3 md:gap-5">
      {products.map((product, index) => {
        const featured = index === 0 && products.length > 2;

        return (
          <ProductCard
            key={product.id}
            product={product}
            currency={currency}
            lang={lang}
            primaryColor={primaryColor}
            featured={featured}
            className={featured ? "md:col-span-2 md:row-span-2" : undefined}
          />
        );
      })}
    </div>
  );
}

function TastingMenuBanner({
  lang,
  currency,
  primaryColor,
}: {
  lang: MenuLang;
  currency: string;
  primaryColor: string;
}) {
  const isRtl = lang === "ar";

  return (
    <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
      <div
        className="flex flex-col gap-4 rounded-xl p-6 text-white shadow-sm sm:flex-row sm:items-center sm:justify-between"
        style={{ backgroundColor: primaryColor || "#B5540A" }}
      >
        <div className="text-start">
          <h2 className="text-xl font-black">
            {isRtl ? "قائمة تذوق الشيف" : "Chef's Tasting Menu"}
          </h2>
          <p className="mt-2 max-w-2xl text-sm font-semibold leading-6 text-white/82">
            {isRtl
              ? "تجربة مختارة من أطباقنا المميزة، اسأل النادل عن التفاصيل والتوفر."
              : "A curated run through our signature dishes. Ask your waiter for details and availability."}
          </p>
        </div>
        <div className="inline-flex w-max flex-col rounded-lg bg-white/14 px-5 py-3 text-start backdrop-blur-md">
          <span className="text-xs font-bold text-white/72">
            {isRtl ? "ابتداءً من" : "Starting from"}
          </span>
          <span className="text-2xl font-black" dir="ltr">
            {new Intl.NumberFormat("en-US").format(45000)} {currency}
          </span>
        </div>
      </div>
    </section>
  );
}
