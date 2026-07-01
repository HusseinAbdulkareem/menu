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
import { motion } from "framer-motion";
import {
  Armchair,
  Bell,
  Droplets,
  Globe2,
  Grid2X2,
  ReceiptText,
  Search,
  UserRound,
  Utensils,
  X,
} from "lucide-react";
import type {
  MenuLang,
  ProductCustomizationResult,
  PublicMenuData,
  PublicProduct,
  SelectedProduct,
} from "@/client/types/menu";
import { staggerContainer } from "@/client/lib/animations";
import type { TabCategory } from "./CategoryTabs";
import { EmptyState } from "./EmptyState";
import { ProductCard } from "./ProductCard";
import { ProductModal } from "./ProductModal";
import { RestaurantFooter } from "./RestaurantFooter";
import { RestaurantHero } from "./RestaurantHero";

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

  const searchResults = useMemo(() => {
    if (!activeSearchQuery) return [];
    const q = activeSearchQuery.toLowerCase();
    return allProducts.filter(
      (p) =>
        p.nameAr.toLowerCase().includes(q) ||
        p.nameEn.toLowerCase().includes(q) ||
        (p.descriptionAr ?? "").toLowerCase().includes(q) ||
        (p.descriptionEn ?? "").toLowerCase().includes(q),
    );
  }, [activeSearchQuery, allProducts]);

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

  const observersRef = useRef<IntersectionObserver[]>([]);

  useEffect(() => {
    if (isSearching) return;

    observersRef.current.forEach((o) => o.disconnect());
    observersRef.current = [];

    const sectionIds = [
      "all",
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
        { rootMargin: "-130px 0px -64% 0px", threshold: 0 },
      );

      obs.observe(el);
      observersRef.current.push(obs);
    }

    return () => {
      observersRef.current.forEach((o) => o.disconnect());
    };
  }, [categories, hasFeatured, isSearching]);

  useEffect(() => {
    if (isSearching) return;

    const activeEl = categoryNavRef.current?.querySelector(
      `[data-cat-id="${activeCategory}"]`,
    ) as HTMLElement | null;

    activeEl?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [activeCategory, isSearching]);

  const scrollToCategory = (catId: string) => {
    setActiveCategory(catId);
    const el = document.getElementById(`section-${catId}`);
    if (!el) return;
    const offset = el.getBoundingClientRect().top + window.scrollY - 88;
    window.scrollTo({ top: offset, behavior: "smooth" });
  };

  const allEmpty = categories.length === 0 || allProducts.length === 0;
  const visibleProducts = isSearching
    ? searchResults
    : displayedFeaturedProducts;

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

          <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 shadow-[0_18px_46px_rgba(15,23,42,0.08)] backdrop-blur-2xl">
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
              className="sticky top-[180px] z-40 border-b border-slate-200/70 bg-white/92 px-0 py-3 shadow-[0_14px_38px_rgba(15,23,42,0.08)] backdrop-blur-2xl transition-all duration-300 md:top-[93px]"
            >
              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white via-white/85 to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white via-white/85 to-transparent" />

              {isSearching ? (
                <motion.div
                  key="search-filter-state"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-1 md:px-7"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-black uppercase tracking-[0.22em] text-slate-400">
                      {isRtl ? "البحث في القائمة" : "Searching menu"}
                    </p>
                    <p className="mt-1 truncate text-sm font-black text-[#0A4F39]">
                      {activeSearchQuery || searchQuery}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-[#0A4F39]/15 bg-[#0A4F39]/5 px-4 py-2 text-xs font-black text-[#0A4F39]">
                    {isRtl ? "كل الأقسام" : "All categories"}
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  key="category-filter-state"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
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
                          onClick={() => scrollToCategory(cat.id)}
                          aria-current={isActive ? "true" : undefined}
                          className={`relative shrink-0 snap-center overflow-hidden rounded-full border px-5 py-3 text-sm font-black outline-none transition-all duration-300 active:scale-95 focus-visible:ring-2 focus-visible:ring-[#0A4F39] focus-visible:ring-offset-2 sm:px-6 ${
                            isActive
                              ? "scale-[1.04] border-[#0A4F39] bg-[#0A4F39] text-white shadow-[0_16px_36px_rgba(10,79,57,0.26)]"
                              : "border-slate-200 bg-[#F6F8FB] text-slate-700 shadow-sm hover:-translate-y-0.5 hover:border-[#0A4F39]/25 hover:bg-white hover:text-[#0A4F39] hover:shadow-[0_12px_30px_rgba(15,23,42,0.08)]"
                          }`}
                        >
                          {isActive && (
                            <span className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.28),transparent_58%)]" />
                          )}
                          <span className="relative">{label}</span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </nav>
          )}

          <main className="px-4 py-5 md:px-7 md:py-7">
            {allEmpty ? (
              <EmptyState lang={lang} />
            ) : isSearching ? (
              <motion.section
                key="search-results"
                id="section-all"
                className="scroll-mt-36"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24 }}
              >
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
                    isRtl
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
                  <SearchEmptyState
                    lang={lang}
                    query={activeSearchQuery || searchQuery}
                  />
                )}
              </motion.section>
            ) : (
              <motion.div
                key="browse-sections"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24 }}
              >
                <section
                  id="section-all"
                  className="scroll-mt-36 rounded-[2rem] border border-white/80 bg-white/60 p-4 shadow-[0_18px_54px_rgba(15,23,42,0.07)] backdrop-blur-xl md:p-6"
                >
                  <SectionTitle
                    title={isRtl ? "الأطباق الأكثر طلباً" : "Most Ordered"}
                    description={
                      isRtl
                        ? "تصفح قائمتنا الفاخرة وأخبر النادل باختياراتك المفضلة عند الطلب."
                        : "Browse our signature menu and tell the waiter your favorites."
                    }
                  />
                  <ProductGrid
                    products={visibleProducts}
                    currency={restaurant.currency}
                    lang={lang}
                    primaryColor={restaurant.primaryColor || DARK_GREEN}
                    findCategoryForProduct={findCategoryForProduct}
                    openProduct={openProduct}
                  />
                </section>

                {hasFeatured && (
                  <section
                    id={`section-${FEATURED_ID}`}
                    className="mt-8 scroll-mt-36"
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
                    id={`section-${cat.id}`}
                    className="mt-9 scroll-mt-36"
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
                      <EmptyState lang={lang} />
                    )}
                  </section>
                ))}
              </motion.div>
            )}
          </main>

          <RestaurantFooter lang={lang} />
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
      <span className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-r from-[#0A4F39]/12 via-white to-[#FFD85C]/24 opacity-80 blur-lg transition duration-300 group-focus-within:opacity-100" />
      <span
        className={`pointer-events-none absolute top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-[#0A4F39] text-[#FFD85C] shadow-[0_12px_28px_rgba(10,79,57,0.22)] transition duration-300 group-focus-within:scale-105 ${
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
        className={`relative h-[52px] w-full rounded-full border border-white bg-white/92 py-3 text-sm font-black text-[#10231D] shadow-[0_18px_50px_rgba(15,23,42,0.08)] outline-none transition duration-300 placeholder:text-slate-400 focus:border-[#0A4F39]/40 focus:bg-white focus:shadow-[0_22px_60px_rgba(10,79,57,0.14)] ${
          isRtl ? "pl-14 pr-14 text-right" : "pl-14 pr-14 text-left"
        }`}
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          className={`absolute top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-slate-100 text-slate-500 shadow-sm transition hover:bg-[#0A4F39] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4F39] focus-visible:ring-offset-2 ${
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

function SearchEmptyState({ lang, query }: { lang: MenuLang; query: string }) {
  const isRtl = lang === "ar";

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-white bg-white/88 p-8 text-center shadow-[0_22px_70px_rgba(15,23,42,0.1)] backdrop-blur-xl">
      <div className="pointer-events-none absolute left-1/2 top-0 h-40 w-72 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(10,79,57,0.12)_0%,rgba(10,79,57,0)_70%)]" />
      <div className="relative mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-[#0A4F39] text-[#FFD85C] shadow-[0_18px_42px_rgba(10,79,57,0.22)]">
        <Search size={28} />
      </div>
      <h3 className="relative mt-5 text-2xl font-black text-[#083D2E]">
        {isRtl ? "ما لقينا نتائج" : "No matching dishes"}
      </h3>
      <p className="relative mx-auto mt-3 max-w-md text-sm font-semibold leading-7 text-slate-600">
        {isRtl
          ? `جرّب كلمة ثانية أو امسح البحث للرجوع إلى كل الأصناف. بحثك: "${query}".`
          : `Try another keyword or clear search to return to all categories. Search: "${query}".`}
      </p>
    </div>
  );
}

function QuickAction({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <button className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border border-[#0A4F39]/20 bg-white text-sm font-bold text-[#0A4F39] shadow-sm first:bg-[#FFD85C] first:text-[#4B3B00]">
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
        <span className="h-2.5 w-2.5 rounded-full bg-[#FFD85C] shadow-[0_0_0_6px_rgba(255,216,92,0.22)]" />
        <span className="h-px w-14 bg-gradient-to-r from-[#FFD85C] to-transparent" />
      </div>
      <h2 className="text-3xl font-black leading-tight tracking-tight text-[#083D2E] md:text-[2.65rem]">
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
    return <EmptyState lang={lang} />;
  }

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-2 items-stretch gap-4 sm:gap-5 md:grid-cols-2 md:gap-6 min-[992px]:grid-cols-3 min-[1200px]:grid-cols-4 xl:gap-7 2xl:gap-8"
    >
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
    </motion.div>
  );
}
