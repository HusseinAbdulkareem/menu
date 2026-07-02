"use client";

import {
  useCallback,
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";
import { ConfigProvider } from "antd";
import arEG from "antd/locale/ar_EG";
import enUS from "antd/locale/en_US";
import {
  Bell,
  Droplets,
  Globe2,
  Grid2X2,
  PackageOpen,
  ReceiptText,
  Search,
  Utensils,
  UtensilsCrossed,
  X,
} from "lucide-react";
import type {
  MenuLang,
  ProductCustomizationResult,
  PublicMenuData,
  PublicProduct,
  SelectedProduct,
} from "@/client/types/menu";
import { trackMenuVisit } from "@/client/services/analytics.service";
import type { TabCategory } from "./CategoryTabs";
import { EmptyState } from "./EmptyState";
import { ProductCard } from "./ProductCard";
import { ProductModal } from "./ProductModal";
import { RestaurantFooter } from "./RestaurantFooter";
import { RestaurantHero } from "./RestaurantHero";
import { RestaurantStatusBar } from "./RestaurantStatusBar";

const FEATURED_ID = "__featured__";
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
  const [selected, setSelected] = useState<SelectedProduct | null>(null);
  const [, setLastCustomization] = useState<ProductCustomizationResult | null>(
    null,
  );
  const categoryNavRef = useRef<HTMLDivElement>(null);
  const hasTrackedVisitRef = useRef(false);
  const deferredSearchQuery = useDeferredValue(searchQuery);

  const isRtl = lang === "ar";
  const isSearching = searchQuery.trim().length > 0;
  const activeSearchQuery = deferredSearchQuery.trim();
  const restaurantName = isRtl ? restaurant.nameAr : restaurant.nameEn;

  const featuredProducts = useMemo(
    () => categories.flatMap((c) => c.products).filter((p) => p.isFeatured),
    [categories],
  );

  const hasFeatured = featuredProducts.length > 0;

  const tabCategories = useMemo<TabCategory[]>(() => {
    const tabs: TabCategory[] = [{ id: "all", nameAr: "الكل", nameEn: "All" }];
    if (hasFeatured) {
      tabs.push({ id: FEATURED_ID, nameAr: "الأكثر طلباً", nameEn: "Popular" });
    }
    for (const cat of categories) {
      tabs.push({ id: cat.id, nameAr: cat.nameAr, nameEn: cat.nameEn });
    }
    return tabs;
  }, [categories, hasFeatured]);

  const allProducts = useMemo(
    () => categories.flatMap((c) => c.products),
    [categories],
  );

  const displayedFeaturedProducts = hasFeatured
    ? featuredProducts
    : allProducts.slice(0, 4);

  // The active tab now filters the menu instead of scrolling to a section:
  // "all" keeps the full multi-section browse, anything else narrows the
  // page down to a single category (or the featured set).
  const selectedCategory = useMemo(() => {
    if (activeCategory === "all") return null;
    if (activeCategory === FEATURED_ID) {
      return {
        products: featuredProducts,
        title: isRtl ? "اختيار الشيف" : "Chef Picks",
        description: isRtl
          ? "أطباق يرشحها الشيف لتجربة مميزة."
          : "Chef-recommended dishes for a polished table.",
      };
    }
    const cat = categories.find((c) => c.id === activeCategory);
    return {
      products: cat?.products ?? [],
      title: cat ? (isRtl ? cat.nameAr : cat.nameEn) : "",
      description: isRtl
        ? "اختر الطبق المناسب من هذا القسم."
        : "Choose your favorite dish from this section.",
    };
  }, [activeCategory, categories, featuredProducts, isRtl]);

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

  const handleCustomizationConfirm = useCallback(
    (result: ProductCustomizationResult) => {
      setLastCustomization(result);
      console.info("Product customization ready for cart", result);
    },
    [],
  );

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
        className="min-h-screen bg-[#F7F9FC] text-[#10231D]"
        dir={isRtl ? "rtl" : "ltr"}
      >
        <div className="mx-auto min-h-screen w-full overflow-hidden bg-[#F7F9FC]">
          <RestaurantHero
            restaurant={restaurant}
            lang={lang}
            onLangToggle={() => setLang((l) => (l === "ar" ? "en" : "ar"))}
          />

          <RestaurantStatusBar restaurant={restaurant} lang={lang} />

          <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 shadow-sm backdrop-blur-xl">
            <div className="hidden items-center justify-between gap-5 px-7 py-5 md:flex">
              <div className="flex items-center gap-4">
                <SearchField
                  value={searchQuery}
                  onChange={setSearchQuery}
                  isRtl={isRtl}
                  className="w-[min(460px,42vw)]"
                />
              </div>

              <div className="flex items-center gap-10">
                <button
                  onClick={() => setLang((l) => (l === "ar" ? "en" : "ar"))}
                  className="text-4xl font-black tracking-tight text-[#083D2E]"
                  aria-label={isRtl ? "تغيير اللغة" : "Change language"}
                >
                  MenuFlow
                </button>
              </div>
            </div>

            <div className="md:hidden">
              <div className="flex items-center justify-between px-4 py-4">
                <button
                  onClick={() => setLang((l) => (l === "ar" ? "en" : "ar"))}
                  className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-[#15231F] shadow-sm"
                  aria-label={isRtl ? "تغيير اللغة" : "Change language"}
                >
                  <Globe2 size={22} />
                </button>
                <div className="text-center">
                  <h1 className="text-2xl font-black text-[#083D2E]">
                    {restaurantName}
                  </h1>
                  <p className="mt-0.5 inline-flex items-center gap-1 text-xs font-bold text-slate-700">
                    {isRtl ? "طاولة 12" : "Table 12"}
                    <Grid2X2 size={13} />
                  </p>
                </div>
                <span className="grid h-12 w-12 place-items-center rounded-full bg-[#0A4F39] text-white shadow-sm">
                  <Utensils size={24} />
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 border-y border-slate-200 bg-white px-4 py-3">
                <QuickAction
                  icon={<Bell size={19} />}
                  label={isRtl ? "طلب النادل" : "Waiter"}
                />
                <QuickAction
                  icon={<Droplets size={19} />}
                  label={isRtl ? "طلب ماء" : "Water"}
                />
                <QuickAction
                  icon={<ReceiptText size={19} />}
                  label={isRtl ? "طلب الفاتورة" : "Bill"}
                />
              </div>
            </div>

            <div className="border-b border-slate-200 bg-[#EEF3FB] px-4 py-2 text-center text-sm font-bold text-[#0A4F39] md:hidden">
              {isRtl
                ? "يرجى إبلاغ النادل بطلبك عند جاهزيتك"
                : "Please tell the waiter when your order is ready"}
            </div>

            <div className="bg-white/92 px-4 py-3 md:hidden">
              <SearchField
                value={searchQuery}
                onChange={setSearchQuery}
                isRtl={isRtl}
              />
            </div>
          </header>

          {tabCategories.length > 0 && (
            <nav
              aria-label={isRtl ? "تصنيفات القائمة" : "Menu categories"}
              className="sticky top-[180px] z-40 border-b border-slate-200/70 bg-white/92 px-0 py-3 shadow-sm backdrop-blur-xl md:top-[93px]"
            >
              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white via-white/85 to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white via-white/85 to-transparent" />

              <div
                className="w-full overflow-x-auto scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
                ref={categoryNavRef}
              >
                <div className="mx-auto flex w-max min-w-full max-w-max snap-x snap-mandatory gap-2.5 px-4 py-1 sm:gap-3 md:px-7 lg:justify-center">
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
                        className={`shrink-0 snap-center rounded-full border px-5 py-3 text-sm font-black outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-[#0A4F39] focus-visible:ring-offset-2 sm:px-6 ${
                          isActive
                            ? "border-[#0A4F39] bg-[#0A4F39] text-white shadow-sm"
                            : "border-slate-200 bg-[#F6F8FB] text-slate-700 hover:border-[#0A4F39]/25 hover:bg-white hover:text-[#0A4F39]"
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

          <main className="px-4 py-5 md:px-7 md:py-7">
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
                    findCategoryForProduct={findCategoryForProduct}
                    openProduct={openProduct}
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
                    findCategoryForProduct={findCategoryForProduct}
                    openProduct={openProduct}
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
                <section className="rounded-[2rem] border border-white/80 bg-white/60 p-4 shadow-sm backdrop-blur-xl md:p-6">
                  <SectionTitle
                    title={isRtl ? "الأطباق الأكثر طلباً" : "Most Ordered"}
                    description={
                      isRtl
                        ? "تصفح قائمتنا الفاخرة وأخبر النادل باختياراتك المفضلة عند الطلب."
                        : "Browse our signature menu and tell the waiter your favorites."
                    }
                  />
                  <ProductGrid
                    products={displayedFeaturedProducts}
                    currency={restaurant.currency}
                    lang={lang}
                    primaryColor={restaurant.primaryColor || DARK_GREEN}
                    findCategoryForProduct={findCategoryForProduct}
                    openProduct={openProduct}
                  />
                </section>

                {hasFeatured && (
                  <section
                    className="mt-8"
                    aria-label={isRtl ? "الأكثر طلباً" : "Popular"}
                  >
                    <SectionTitle
                      title={isRtl ? "اختيار الشيف" : "Chef Picks"}
                      description={
                        isRtl
                          ? "أطباق يرشحها الشيف لتجربة مميزة."
                          : "Chef-recommended dishes for a polished table."
                      }
                    />
                    <ProductGrid
                      products={featuredProducts}
                      currency={restaurant.currency}
                      lang={lang}
                      primaryColor={restaurant.primaryColor || DARK_GREEN}
                      findCategoryForProduct={findCategoryForProduct}
                      openProduct={openProduct}
                    />
                  </section>
                )}

                {categories.map((cat) => (
                  <section
                    key={cat.id}
                    className="mt-9"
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
                        findCategoryForProduct={findCategoryForProduct}
                        openProduct={(product) =>
                          openProduct(product, cat.nameAr, cat.nameEn)
                        }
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

          <RestaurantFooter restaurant={restaurant} lang={lang} />
        </div>

        <ProductModal
          selected={selected}
          currency={restaurant.currency}
          lang={lang}
          primaryColor={restaurant.primaryColor || DARK_GREEN}
          onClose={() => setSelected(null)}
          onConfirm={handleCustomizationConfirm}
        />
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

function QuickAction({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <button
      type="button"
      className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-[#0A4F39]/20 bg-white text-sm font-bold text-[#0A4F39] shadow-sm transition-colors duration-150 first:bg-[#FFD85C] first:text-[#4B3B00] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4F39] focus-visible:ring-offset-2"
    >
      {icon}
      <span className="truncate">{label}</span>
    </button>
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
    <div className="mb-5 text-start md:mb-7">
      <div className="mb-3 flex items-center gap-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FFD85C]" />
        <span className="h-px w-14 bg-gradient-to-r from-[#FFD85C] to-transparent" />
      </div>
      <h2
        aria-live="polite"
        className="text-3xl font-black leading-tight tracking-tight text-[#083D2E] md:text-[2.65rem]"
      >
        {title}
      </h2>
      <p className="mt-3 max-w-2xl border-s-4 border-[#FFD85C] ps-4 text-sm font-semibold leading-7 text-slate-600 md:text-base">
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
  findCategoryForProduct,
  openProduct,
}: {
  products: PublicProduct[];
  currency: string;
  lang: MenuLang;
  primaryColor: string;
  findCategoryForProduct: (
    productId: string,
  ) => { nameAr: string; nameEn: string } | undefined;
  openProduct: (
    product: PublicProduct,
    catNameAr?: string,
    catNameEn?: string,
  ) => void;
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
    <div className="grid grid-cols-2 items-stretch gap-4 sm:gap-5 md:grid-cols-4 md:gap-5 xl:gap-7 2xl:gap-8">
      {products.map((product) => {
        const cat = findCategoryForProduct(product.id);
        return (
          <ProductCard
            key={product.id}
            product={product}
            currency={currency}
            lang={lang}
            primaryColor={primaryColor}
            onClick={() => openProduct(product, cat?.nameAr, cat?.nameEn)}
          />
        );
      })}
    </div>
  );
}
