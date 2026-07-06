import type { MenuTheme } from "./types";

/**
 * The default theme — a literal token-for-token capture of the menu's
 * pre-existing hardcoded design. Every value here matches the class strings
 * that used to live directly in MenuView/ProductCard/RestaurantHero/
 * RestaurantFooter, so switching the menu over to the theme engine changes
 * nothing visually.
 */
export const defaultTheme: MenuTheme = {
  id: "default",
  name: "Default",

  colors: {
    primaryFallback: "#064B35",
    accent: "#B5540A",
  },

  typography: {
    fontFamilyClassName: "font-sans",
  },

  radius: {
    none: "rounded-none",
    sm: "rounded-lg",
    md: "rounded-xl",
    lg: "rounded-2xl",
    xl: "rounded-[2rem]",
    pill: "rounded-full",
  },

  shadow: {
    none: "shadow-none",
    sm: "shadow-sm",
    md: "shadow-md",
    lg: "shadow-lg",
  },

  spacing: {
    density: "comfortable",
    firstSectionSpacingClassName: "mt-5",
    secondarySectionSpacingClassName: "mt-8",
    sectionSpacingClassName: "mt-9",
  },

  background: {
    rootClassName: "min-h-screen bg-[#F5F6F8] text-[#10231D]",
    innerClassName: "mx-auto min-h-screen w-full overflow-hidden bg-[#F5F6F8]",
  },

  hero: {
    sectionClassName: "relative isolate overflow-hidden bg-[#151611] text-white",
    baseGradientClassName:
      "absolute inset-0 bg-[linear-gradient(135deg,#171916_0%,#31291D_55%,#151611_100%)]",
    imageOverlayClassName:
      "absolute inset-0 bg-[linear-gradient(90deg,rgba(12,13,10,0.86),rgba(12,13,10,0.42)_48%,rgba(12,13,10,0.86)),linear-gradient(0deg,rgba(12,13,10,0.62),rgba(12,13,10,0.14)_42%,rgba(12,13,10,0.64))]",
    containerClassName:
      "relative mx-auto flex min-h-[390px] w-full max-w-7xl flex-col px-4 sm:min-h-[430px] sm:px-6 lg:px-8",
    topBarClassName:
      "flex h-14 items-center justify-between gap-4 border-b border-white/10 text-xs font-bold",
    langToggleClassName:
      "inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-white backdrop-blur-md transition-colors duration-150 hover:bg-white/16 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70",
    statusDotBaseClassName: "h-2 w-2 rounded-full",
    statusDotOpenClassName: "bg-emerald-300",
    statusDotClosedClassName: "bg-rose-300",
    contentWrapperClassName: "flex flex-1 items-center py-10 sm:py-12",
    eyebrowClassName:
      "mb-3 text-xs font-black uppercase tracking-[0.22em] text-[#F4B161]",
    titleClassName: "text-4xl font-black leading-tight tracking-tight sm:text-5xl",
    descriptionClassName:
      "mt-4 max-w-lg text-sm font-semibold leading-7 text-white/82 sm:text-base",
    infoPillsWrapperClassName: "mt-6 flex flex-wrap gap-2.5",
    infoPillClassName:
      "inline-flex max-w-full items-center gap-2 rounded-full bg-black/28 px-3 py-2 text-xs font-bold text-white/88 backdrop-blur-md",
    infoPillIconClassName: "text-[#F4B161]",
    actionsWrapperClassName: "mt-5 flex flex-wrap gap-2.5",
    actionButtonClassName:
      "grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/12 text-white backdrop-blur-md transition-colors duration-150 hover:bg-[#F4B161] hover:text-[#211206] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70",
  },

  pageHeader: {
    eyebrowClassName: "text-xs font-black uppercase tracking-[0.18em] text-[#B5540A]",
    titleClassName: "mt-2 text-2xl font-black tracking-tight text-[#151B18]",
    subtitleClassName:
      "mt-1 inline-flex items-center gap-1.5 text-xs font-bold text-slate-500",
  },

  searchBar: {
    wrapperClassName: "group relative block",
    iconWrapperClassName:
      "pointer-events-none absolute top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-[#0A4F39] text-[#FFD85C]",
    inputClassName:
      "relative h-[52px] w-full rounded-full border border-slate-200 bg-white py-3 text-sm font-black text-[#10231D] outline-none transition-colors duration-150 placeholder:text-slate-400 focus:border-[#0A4F39]/40",
    clearButtonClassName:
      "absolute top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-slate-100 text-slate-500 transition-colors duration-150 hover:bg-[#0A4F39] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4F39] focus-visible:ring-offset-2",
  },

  categoryNav: {
    navClassName:
      "sticky top-0 z-40 -mx-4 mt-5 border-y border-slate-200/80 bg-[#F5F6F8]/95 py-3 backdrop-blur-xl sm:-mx-6 lg:-mx-8",
    scrollTrackClassName:
      "w-full overflow-x-auto scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
    itemsWrapperClassName:
      "flex w-max min-w-full snap-x snap-mandatory gap-2 px-4 py-1 sm:px-6 lg:px-8",
    itemBaseClassName:
      "shrink-0 snap-center rounded-full border px-4 py-2 text-xs font-black outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-[#B5540A] focus-visible:ring-offset-2 sm:px-5",
    itemActiveClassName: "border-[#B5540A] bg-[#B5540A] text-white shadow-sm",
    itemInactiveClassName:
      "border-slate-200 bg-white text-slate-600 hover:border-[#B5540A]/25 hover:text-[#B5540A]",
  },

  sectionTitle: {
    wrapperClassName: "mb-4 text-start md:mb-5",
    markerRowClassName: "mb-2 flex items-center gap-2",
    markerDotClassName: "h-1.5 w-1.5 rounded-full bg-[#B5540A]",
    markerLineClassName: "h-px w-10 bg-[#B5540A]/50",
    titleClassName:
      "text-xl font-black leading-tight tracking-tight text-[#151B18] md:text-2xl",
    descriptionClassName:
      "mt-2 max-w-2xl text-xs font-semibold leading-6 text-slate-500 md:text-sm",
  },

  productCard: {
    gridClassName: "grid grid-cols-2 items-stretch gap-4 md:grid-cols-3 md:gap-5",
    containerClassName:
      "group flex h-full w-full flex-col overflow-hidden rounded-xl border border-slate-100 bg-white text-start shadow-sm transition-colors duration-150 hover:border-[#C9B28A]/55",
    containerFeaturedClassName: "md:grid md:grid-rows-[minmax(0,1fr)_auto]",
    imageWrapperBaseClassName: "relative overflow-hidden bg-slate-100",
    imageWrapperFeaturedClassName: "aspect-[16/9] md:aspect-auto md:min-h-[280px]",
    imageWrapperDefaultClassName: "aspect-[4/3]",
    imageOverlayClassName:
      "absolute inset-0 bg-gradient-to-t from-slate-950/24 via-transparent to-white/5",
    imageFallbackWrapperClassName:
      "relative grid h-full w-full place-items-center bg-gradient-to-br",
    imageFallbackOverlayClassName:
      "absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.42),transparent_52%)]",
    imageFallbackIconChipClassName:
      "relative grid h-16 w-16 place-items-center rounded-3xl border border-white/40 bg-white/18 text-white shadow-sm backdrop-blur-xl",
    badgesWrapperClassName:
      "absolute inset-x-2 top-2 flex flex-wrap gap-1.5 sm:inset-x-3 sm:top-3",
    badges: {
      baseClassName:
        "inline-flex max-w-full items-center gap-1 rounded-full border px-2 py-1 text-[9px] font-black shadow-sm backdrop-blur-xl sm:text-[10px]",
      unavailableClassName: "border-slate-200/80 bg-white/92 text-slate-600",
      chefClassName: "border-amber-200/80 bg-[#FFF4CC]/95 text-[#7A5A00]",
      newClassName: "border-sky-200/80 bg-sky-50/95 text-sky-700",
      vegetarianClassName: "border-emerald-200/80 bg-emerald-50/95 text-emerald-700",
      spicyClassName: "border-red-200/80 bg-red-50/95 text-red-700",
    },
    contentWrapperClassName: "flex flex-1 flex-col gap-3 p-4",
    contentWrapperFeaturedClassName: "sm:p-5",
    titleClassName: "font-black leading-tight tracking-tight text-[#171B18]",
    titleFeaturedClassName: "text-xl sm:text-2xl",
    titleDefaultClassName: "text-sm sm:text-base",
    descriptionClassName: "mt-2 font-semibold leading-5 text-slate-500",
    descriptionFeaturedClassName: "line-clamp-2 text-sm sm:leading-6",
    descriptionDefaultClassName: "line-clamp-2 text-xs",
    priceClassName: "shrink-0 whitespace-nowrap font-black leading-none",
    priceFeaturedClassName: "text-base",
    priceDefaultClassName: "text-xs sm:text-sm",
    sizesWrapperClassName: "mt-auto border-t border-slate-100 pt-3",
    sizesLabelClassName:
      "mb-2 text-[10px] font-black uppercase tracking-wide text-slate-400 sm:text-[11px]",
    sizeRowNameClassName: "min-w-0 truncate font-bold text-[#13201D]",
    sizeRowPriceClassName: "shrink-0 font-black",
    extrasWrapperClassName: "border-t border-slate-100 pt-3",
    extrasLabelClassName:
      "mb-2 text-[10px] font-black uppercase tracking-wide text-[#7A5A00] sm:text-[11px]",
    extraRowNameClassName: "min-w-0 truncate font-bold text-[#3B2E07]",
    extraRowPriceClassName: "shrink-0 font-black text-[#7A5A00]",
  },

  footer: {
    footerClassName:
      "mt-16 overflow-hidden rounded-t-[1.75rem] bg-[#0F1612] text-white shadow-lg sm:mt-20 sm:rounded-t-[2.5rem]",
    containerClassName:
      "relative mx-auto max-w-7xl px-4 py-10 sm:px-7 sm:py-12 lg:px-10 lg:py-16",
    glowPrimaryClassName:
      "pointer-events-none absolute left-1/2 top-0 h-72 w-[min(42rem,120vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(232,195,106,0.16)_0%,rgba(232,195,106,0)_70%)]",
    glowSecondaryClassName:
      "pointer-events-none absolute -bottom-24 right-10 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(10,79,57,0.52)_0%,rgba(10,79,57,0)_70%)]",
    gridClassName:
      "relative grid min-w-0 gap-5 sm:gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start",
    infoCardClassName:
      "min-w-0 rounded-[1.5rem] border border-white/10 bg-white/[0.07] p-4 shadow-lg backdrop-blur-xl sm:rounded-[2rem] sm:p-7",
    infoLabelClassName:
      "mb-5 break-words text-[11px] font-black uppercase tracking-[0.18em] text-[#E8C36A]/80 sm:text-xs sm:tracking-[0.28em]",
    logoFrameClassName:
      "grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-[1.4rem] border border-[#E8C36A]/38 bg-white/10 p-1 shadow-sm sm:h-24 sm:w-24 sm:rounded-[1.8rem]",
    logoInnerClassName:
      "relative h-full w-full overflow-hidden rounded-[1.45rem] bg-[#121816]",
    logoFallbackClassName:
      "flex h-full w-full items-center justify-center text-3xl font-black text-[#E8C36A] sm:text-4xl",
    nameClassName:
      "break-words text-2xl font-black leading-tight tracking-tight text-white sm:text-4xl",
    alternateNameClassName:
      "mt-2 break-words text-xs font-black uppercase tracking-[0.14em] text-[#E8C36A]/78 sm:text-sm sm:tracking-[0.24em]",
    descriptionClassName:
      "mt-4 max-w-2xl text-sm font-semibold leading-7 text-white/64 sm:text-base",
    hoursCardClassName:
      "mt-7 rounded-[1.35rem] border border-[#E8C36A]/18 bg-[#E8C36A]/10 p-4 sm:rounded-[1.6rem] sm:p-5",
    hoursIconChipClassName:
      "grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#E8C36A] text-[#1E160C]",
    hoursLabelClassName:
      "block break-words text-[11px] font-black uppercase tracking-[0.14em] text-[#E8C36A]/78 sm:text-xs sm:tracking-[0.22em]",
    hoursValueClassName:
      "mt-2 block break-words text-sm font-black leading-7 text-white sm:text-base",
    sideColumnClassName: "space-y-5",
    cardClassName:
      "min-w-0 rounded-[1.5rem] border border-white/10 bg-white/[0.07] p-4 shadow-lg backdrop-blur-xl sm:rounded-[2rem] sm:p-6",
    cardHeadingClassName: "break-words text-lg font-black text-white sm:text-xl",
    contactIconChipClassName:
      "grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/10 text-[#E8C36A] transition-colors duration-150 group-hover:bg-[#E8C36A] group-hover:text-[#1E160C]",
    contactLabelClassName:
      "block text-[11px] font-black uppercase tracking-[0.2em] text-white/40",
    contactValueClassName: "mt-1 block truncate text-sm font-black text-white/82",
    contactLinkClassName:
      "group flex min-w-0 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-3 transition-colors duration-150 hover:border-[#E8C36A]/40 hover:bg-white/[0.09] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C36A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F1612]",
    contactStaticClassName:
      "flex min-w-0 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-3",
    socialIconButtonClassName:
      "grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.06] text-white/70 shadow-sm backdrop-blur-xl transition-colors duration-150 hover:border-[#E8C36A]/40 hover:bg-[#E8C36A] hover:text-[#1E160C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C36A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F1612]",
    bottomBarClassName:
      "relative mt-8 flex min-w-0 flex-col items-stretch justify-between gap-5 border-t border-white/10 pt-7 text-center sm:mt-10 sm:flex-row sm:items-center sm:text-start",
    poweredByLinkClassName:
      "inline-flex min-w-0 items-center justify-center gap-3 rounded-full border border-white/10 bg-white/[0.045] px-4 py-2.5 text-xs font-black text-white/56 shadow-sm backdrop-blur-xl transition-colors duration-150 hover:border-[#E8C36A]/30 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C36A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F1612] sm:justify-start",
    poweredByIconChipClassName:
      "grid h-8 w-8 place-items-center rounded-full bg-[#E8C36A]/14 text-[#E8C36A]",
    copyrightClassName:
      "break-words text-xs font-bold tracking-[0.08em] text-white/36 sm:tracking-[0.18em]",
  },

  tastingBanner: {
    wrapperClassName: "mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8",
    cardClassName: "rounded-xl p-6 text-white shadow-sm",
    titleClassName: "text-xl font-black",
    descriptionClassName: "mt-2 max-w-2xl text-sm font-semibold leading-6 text-white/82",
  },
};
