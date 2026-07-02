"use client";

import { ProductCardSkeleton } from "@/client/components/menu/ProductCard";
import { RestaurantFooterSkeleton } from "@/client/components/menu/RestaurantFooter";
import { RestaurantHeroSkeleton } from "@/client/components/menu/RestaurantHero";
import { RestaurantStatusBarSkeleton } from "@/client/components/menu/RestaurantStatusBar";

function SectionTitleSkeleton() {
  return (
    <div className="mb-5 space-y-3 md:mb-7">
      <div className="flex items-center gap-3">
        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#FFD85C]/60" />
        <span className="h-px w-14 bg-slate-200" />
      </div>
      <div className="h-9 w-56 animate-pulse rounded-2xl bg-slate-200 md:h-11 md:w-72" />
      <div className="h-4 w-full max-w-xl animate-pulse rounded-full bg-slate-100" />
    </div>
  );
}

function ProductGridSkeleton({ count }: { count: number }) {
  return (
    <div className="grid grid-cols-2 items-stretch gap-4 sm:gap-5 md:grid-cols-4 md:gap-5 xl:gap-7">
      {Array.from({ length: count }, (_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}

export default function RestaurantMenuLoading() {
  return (
    <div className="min-h-screen bg-[#F7F9FC]">
      <div role="status" aria-live="polite" className="sr-only">
        Loading menu…
      </div>

      <div aria-hidden="true">
        <RestaurantHeroSkeleton />

        <RestaurantStatusBarSkeleton />

        {/* Search bar — mirrors MenuView's sticky header exactly so nothing
            shifts once the real header (with search + language toggle) mounts. */}
        <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 shadow-sm backdrop-blur-xl">
          <div className="hidden items-center justify-between gap-5 px-7 py-5 md:flex">
            <div className="h-[52px] w-[min(460px,42vw)] animate-pulse rounded-full bg-slate-100" />
            <div className="h-9 w-36 animate-pulse rounded-full bg-slate-100" />
          </div>

          <div className="md:hidden">
            <div className="flex items-center justify-between px-4 py-4">
              <div className="h-11 w-11 animate-pulse rounded-full bg-slate-100" />
              <div className="space-y-2">
                <div className="mx-auto h-6 w-32 animate-pulse rounded-full bg-slate-200" />
                <div className="mx-auto h-3 w-20 animate-pulse rounded-full bg-slate-100" />
              </div>
              <div className="h-12 w-12 animate-pulse rounded-full bg-slate-200" />
            </div>

            <div className="grid grid-cols-3 gap-2 border-y border-slate-200 bg-white px-4 py-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-11 animate-pulse rounded-xl bg-slate-100"
                />
              ))}
            </div>
          </div>

          <div className="border-b border-slate-200 bg-[#EEF3FB] px-4 py-2 md:hidden">
            <div className="mx-auto h-4 w-2/3 animate-pulse rounded-full bg-[#0A4F39]/15" />
          </div>

          <div className="bg-white/92 px-4 py-3 md:hidden">
            <div className="h-[52px] w-full animate-pulse rounded-full bg-slate-100" />
          </div>
        </header>

        {/* Categories navigation */}
        <nav className="sticky top-[180px] z-40 border-b border-slate-200/70 bg-white/92 px-0 py-3 shadow-sm backdrop-blur-xl md:top-[93px]">
          <div className="flex gap-2.5 overflow-hidden px-4 py-1 sm:gap-3 md:justify-center md:px-7">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="h-11 w-24 shrink-0 animate-pulse rounded-full bg-slate-100 sm:w-28"
              />
            ))}
          </div>
        </nav>

        <main className="px-4 py-5 md:px-7 md:py-7">
          {/* Product grid ("Most Ordered") */}
          <section className="rounded-[2rem] border border-white/80 bg-white/60 p-4 shadow-sm backdrop-blur-xl md:p-6">
            <SectionTitleSkeleton />
            <ProductGridSkeleton count={8} />
          </section>

          {/* Featured section */}
          <section className="mt-8">
            <SectionTitleSkeleton />
            <ProductGridSkeleton count={4} />
          </section>
        </main>

        <RestaurantFooterSkeleton />
      </div>
    </div>
  );
}
