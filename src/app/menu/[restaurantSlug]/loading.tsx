"use client";

export default function RestaurantMenuLoading() {
  return (
    <div className="min-h-screen bg-[#F7F9FC]">
      <div className="relative min-h-[620px] overflow-hidden bg-[#101410]">
        <div className="absolute inset-0 animate-pulse bg-[linear-gradient(135deg,#111611_0%,#1B1F18_48%,#312414_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(232,195,106,0.18),transparent_42%)]" />
        <div className="relative mx-auto flex min-h-[620px] max-w-7xl flex-col justify-center px-4 sm:px-8 lg:px-10">
          <div className="h-32 w-32 rounded-[2.2rem] bg-white/14 shadow-lg backdrop-blur-xl lg:h-40 lg:w-40" />
          <div className="mt-8 h-5 w-32 rounded-full bg-[#E8C36A]/28" />
          <div className="mt-5 h-12 w-3/4 max-w-2xl rounded-2xl bg-white/18 sm:h-16" />
          <div className="mt-4 h-5 w-2/3 max-w-xl rounded-full bg-white/12" />
          <div className="mt-8 flex gap-3">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-12 w-12 rounded-2xl bg-white/14 backdrop-blur-xl"
              />
            ))}
          </div>
        </div>
      </div>

      <div className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/90 px-4 py-4 shadow-sm backdrop-blur-xl md:px-7">
        <div className="h-[52px] max-w-[460px] rounded-full bg-slate-100" />
      </div>

      <div className="border-b border-slate-200/70 bg-white/92 px-4 py-3 md:px-7">
        <div className="flex gap-3 overflow-hidden">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div
              key={item}
              className="h-11 w-28 shrink-0 rounded-full bg-slate-100"
            />
          ))}
        </div>
      </div>

      <main className="px-4 py-5 md:px-7 md:py-7">
        <div className="mb-7 space-y-3">
          <div className="h-3 w-24 rounded-full bg-[#FFD85C]/70" />
          <div className="h-10 w-64 max-w-full rounded-2xl bg-slate-200" />
          <div className="h-4 w-full max-w-xl rounded-full bg-slate-100" />
        </div>

        <div className="grid grid-cols-2 items-stretch gap-4 sm:gap-5 md:grid-cols-4 md:gap-5 xl:gap-7">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
            <div
              key={item}
              className="overflow-hidden rounded-[1.45rem] border border-white bg-white shadow-sm sm:rounded-[1.65rem]"
            >
              <div className="aspect-[4/3] animate-pulse bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200" />
              <div className="space-y-3 p-3 sm:p-4 xl:p-5">
                <div className="h-5 rounded-full bg-slate-200" />
                <div className="h-4 w-4/5 rounded-full bg-slate-100" />
                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3">
                  <div className="h-5 w-16 rounded-full bg-slate-200" />
                  <div className="h-9 w-9 rounded-full bg-[#0A4F39]/12" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
