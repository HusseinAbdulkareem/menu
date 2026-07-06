import type { MenuTheme } from "./types";

/**
 * Elegant Fine Dining — dark, gold-accented, generous spacing, large hero.
 * A premium editorial menu: near-black chrome with ivory cards floating on it.
 */
export const elegantTheme: MenuTheme = {
  id: "elegant",
  name: "Elegant Fine Dining",

  colors: {
    primaryFallback: "#C9A24B",
    accent: "#C9A24B",
  },

  typography: {
    fontFamilyClassName: "font-sans",
  },

  radius: {
    none: "rounded-none",
    sm: "rounded-md",
    md: "rounded-lg",
    lg: "rounded-xl",
    xl: "rounded-[2rem]",
    pill: "rounded-full",
  },

  shadow: {
    none: "shadow-none",
    sm: "shadow-sm",
    md: "shadow-md",
    lg: "shadow-[0_20px_60px_rgba(0,0,0,0.35)]",
  },

  spacing: {
    density: "spacious",
    firstSectionSpacingClassName: "mt-6",
    secondarySectionSpacingClassName: "mt-10",
    sectionSpacingClassName: "mt-12",
  },

  background: {
    rootClassName: "min-h-screen bg-[#0E0D0B] text-[#F4EFE4]",
    innerClassName: "mx-auto min-h-screen w-full overflow-hidden bg-[#0E0D0B]",
  },

  hero: {
    sectionClassName: "relative isolate overflow-hidden bg-[#0B0A08] text-white",
    baseGradientClassName:
      "absolute inset-0 bg-[linear-gradient(160deg,#1A160D_0%,#2B2211_45%,#0B0A08_100%)]",
    imageOverlayClassName:
      "absolute inset-0 bg-[linear-gradient(90deg,rgba(8,7,5,0.92),rgba(8,7,5,0.55)_45%,rgba(8,7,5,0.92)),linear-gradient(0deg,rgba(8,7,5,0.7),rgba(8,7,5,0.1)_40%,rgba(8,7,5,0.75))]",
    containerClassName:
      "relative mx-auto flex min-h-[460px] w-full max-w-7xl flex-col px-6 sm:min-h-[560px] sm:px-10 lg:px-16",
    topBarClassName:
      "flex h-16 items-center justify-between gap-4 border-b border-[#C9A24B]/20 text-xs font-bold uppercase tracking-[0.2em]",
    langToggleClassName:
      "inline-flex items-center gap-2 rounded-full border border-[#C9A24B]/40 bg-[#C9A24B]/10 px-4 py-2 text-[#F4EFE4] backdrop-blur-md transition-colors duration-150 hover:bg-[#C9A24B]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]/70",
    statusDotBaseClassName: "h-2 w-2 rounded-full",
    statusDotOpenClassName: "bg-[#C9A24B]",
    statusDotClosedClassName: "bg-rose-400",
    contentWrapperClassName: "flex flex-1 items-center py-16 sm:py-20",
    eyebrowClassName: "mb-4 text-xs font-black uppercase tracking-[0.36em] text-[#C9A24B]",
    titleClassName: "text-5xl font-black leading-tight tracking-tight text-[#F8F4E9] sm:text-7xl",
    descriptionClassName:
      "mt-5 max-w-lg text-base font-medium leading-8 text-[#E9E0C9]/80 sm:text-lg",
    infoPillsWrapperClassName: "mt-8 flex flex-wrap gap-3",
    infoPillClassName:
      "inline-flex max-w-full items-center gap-2 rounded-full border border-[#C9A24B]/25 bg-black/40 px-4 py-2.5 text-xs font-bold text-[#F4EFE4]/90 backdrop-blur-md",
    infoPillIconClassName: "text-[#C9A24B]",
    actionsWrapperClassName: "mt-7 flex flex-wrap gap-3",
    actionButtonClassName:
      "grid h-10 w-10 place-items-center rounded-full border border-[#C9A24B]/30 bg-[#C9A24B]/10 text-[#F4EFE4] backdrop-blur-md transition-colors duration-150 hover:bg-[#C9A24B] hover:text-[#0B0A08] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]/70",
  },

  pageHeader: {
    eyebrowClassName: "text-xs font-black uppercase tracking-[0.32em] text-[#C9A24B]",
    titleClassName: "mt-3 text-3xl font-black tracking-tight text-[#F4EFE4]",
    subtitleClassName:
      "mt-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#B9AF95]",
  },

  searchBar: {
    wrapperClassName: "group relative block",
    iconWrapperClassName:
      "pointer-events-none absolute top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-[#C9A24B] text-[#0B0A08]",
    inputClassName:
      "relative h-[56px] w-full rounded-xl border border-[#C9A24B]/25 bg-[#17140D] py-3 text-sm font-bold text-[#F4EFE4] outline-none transition-colors duration-150 placeholder:text-[#8A806B] focus:border-[#C9A24B]/60",
    clearButtonClassName:
      "absolute top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-[#2A2416] text-[#B9AF95] transition-colors duration-150 hover:bg-[#C9A24B] hover:text-[#0B0A08] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#17140D]",
  },

  categoryNav: {
    navClassName:
      "sticky top-0 z-40 -mx-4 mt-6 border-y border-[#C9A24B]/15 bg-[#0E0D0B]/95 py-4 backdrop-blur-xl sm:-mx-6 lg:-mx-8",
    scrollTrackClassName:
      "w-full overflow-x-auto scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
    itemsWrapperClassName: "flex w-max min-w-full snap-x snap-mandatory gap-2.5 px-4 py-1 sm:px-6 lg:px-8",
    itemBaseClassName:
      "shrink-0 snap-center rounded-xl border px-5 py-2.5 text-xs font-black uppercase tracking-wide outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-[#C9A24B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E0D0B] sm:px-6",
    itemActiveClassName:
      "border-[#C9A24B] bg-[#C9A24B] text-[#0B0A08] shadow-[0_10px_30px_rgba(201,162,75,0.35)]",
    itemInactiveClassName:
      "border-[#C9A24B]/20 bg-[#17140D] text-[#D8CDB2] hover:border-[#C9A24B]/50 hover:text-[#F4EFE4]",
  },

  sectionTitle: {
    wrapperClassName: "mb-5 text-start md:mb-7",
    markerRowClassName: "mb-3 flex items-center gap-2",
    markerDotClassName: "h-1.5 w-1.5 rounded-full bg-[#C9A24B]",
    markerLineClassName: "h-px w-14 bg-[#C9A24B]/50",
    titleClassName: "text-2xl font-black leading-tight tracking-tight text-[#F4EFE4] md:text-3xl",
    descriptionClassName: "mt-2 max-w-2xl text-xs font-semibold leading-6 text-[#B9AF95] md:text-sm",
  },

  productCard: {
    gridClassName: "grid grid-cols-2 items-stretch gap-5 md:grid-cols-3 md:gap-7",
    containerClassName:
      "group flex h-full w-full flex-col overflow-hidden rounded-xl border border-[#C9A24B]/15 bg-[#FBF8F2] text-start shadow-[0_20px_60px_rgba(0,0,0,0.35)] transition-colors duration-150 hover:border-[#C9A24B]/45",
    containerFeaturedClassName: "md:grid md:grid-rows-[minmax(0,1fr)_auto]",
    imageWrapperBaseClassName: "relative overflow-hidden bg-[#EFE8D6]",
    imageWrapperFeaturedClassName: "aspect-[16/9] md:aspect-auto md:min-h-[300px]",
    imageWrapperDefaultClassName: "aspect-[4/3]",
    imageOverlayClassName: "absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-white/5",
    imageFallbackWrapperClassName: "relative grid h-full w-full place-items-center bg-gradient-to-br",
    imageFallbackOverlayClassName:
      "absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.3),transparent_55%)]",
    imageFallbackIconChipClassName:
      "relative grid h-16 w-16 place-items-center rounded-2xl border border-white/30 bg-white/15 text-white shadow-sm backdrop-blur-xl",
    badgesWrapperClassName: "absolute inset-x-2 top-2 flex flex-wrap gap-1.5 sm:inset-x-3 sm:top-3",
    badges: {
      baseClassName:
        "inline-flex max-w-full items-center gap-1 rounded-full border px-2.5 py-1 text-[9px] font-black uppercase tracking-wide shadow-sm backdrop-blur-xl sm:text-[10px]",
      unavailableClassName: "border-black/10 bg-white/90 text-neutral-600",
      chefClassName: "border-[#C9A24B]/50 bg-[#C9A24B]/90 text-[#241C08]",
      newClassName: "border-sky-200/80 bg-sky-50/95 text-sky-700",
      vegetarianClassName: "border-emerald-200/80 bg-emerald-50/95 text-emerald-700",
      spicyClassName: "border-red-200/80 bg-red-50/95 text-red-700",
    },
    contentWrapperClassName: "flex flex-1 flex-col gap-3 p-5",
    contentWrapperFeaturedClassName: "sm:p-6",
    titleClassName: "font-black leading-tight tracking-tight text-[#221B0E]",
    titleFeaturedClassName: "text-xl sm:text-2xl",
    titleDefaultClassName: "text-sm sm:text-base",
    descriptionClassName: "mt-2 font-medium leading-5 text-[#7A7160]",
    descriptionFeaturedClassName: "line-clamp-2 text-sm sm:leading-6",
    descriptionDefaultClassName: "line-clamp-2 text-xs",
    priceClassName: "shrink-0 whitespace-nowrap font-black leading-none",
    priceFeaturedClassName: "text-base",
    priceDefaultClassName: "text-xs sm:text-sm",
    sizesWrapperClassName: "mt-auto border-t border-[#C9A24B]/20 pt-3",
    sizesLabelClassName: "mb-2 text-[10px] font-black uppercase tracking-widest text-[#8A7C55] sm:text-[11px]",
    sizeRowNameClassName: "min-w-0 truncate font-bold text-[#221B0E]",
    sizeRowPriceClassName: "shrink-0 font-black",
    extrasWrapperClassName: "border-t border-[#C9A24B]/20 pt-3",
    extrasLabelClassName: "mb-2 text-[10px] font-black uppercase tracking-widest text-[#8A6B1F] sm:text-[11px]",
    extraRowNameClassName: "min-w-0 truncate font-bold text-[#4A3B14]",
    extraRowPriceClassName: "shrink-0 font-black text-[#8A6B1F]",
  },

  footer: {
    footerClassName: "mt-20 overflow-hidden rounded-t-[2rem] bg-[#0B0A08] text-[#F4EFE4] shadow-lg sm:mt-24 sm:rounded-t-[3rem]",
    containerClassName: "relative mx-auto max-w-7xl px-6 py-12 sm:px-8 sm:py-16 lg:px-14 lg:py-20",
    glowPrimaryClassName:
      "pointer-events-none absolute left-1/2 top-0 h-72 w-[min(42rem,120vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,162,75,0.18)_0%,rgba(201,162,75,0)_70%)]",
    glowSecondaryClassName:
      "pointer-events-none absolute -bottom-24 right-10 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(201,162,75,0.12)_0%,rgba(201,162,75,0)_70%)]",
    gridClassName:
      "relative grid min-w-0 gap-6 sm:gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start",
    infoCardClassName:
      "min-w-0 rounded-xl border border-[#C9A24B]/15 bg-white/[0.04] p-5 shadow-lg backdrop-blur-xl sm:p-8",
    infoLabelClassName:
      "mb-6 break-words text-[11px] font-black uppercase tracking-[0.3em] text-[#C9A24B]/85 sm:text-xs sm:tracking-[0.36em]",
    logoFrameClassName:
      "grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-xl border border-[#C9A24B]/40 bg-white/10 p-1 shadow-sm sm:h-24 sm:w-24",
    logoInnerClassName: "relative h-full w-full overflow-hidden rounded-lg bg-[#141209]",
    logoFallbackClassName: "flex h-full w-full items-center justify-center text-3xl font-black text-[#C9A24B] sm:text-4xl",
    nameClassName: "break-words text-2xl font-black leading-tight tracking-tight text-[#F8F4E9] sm:text-4xl",
    alternateNameClassName:
      "mt-2 break-words text-xs font-black uppercase tracking-[0.2em] text-[#C9A24B]/80 sm:text-sm sm:tracking-[0.3em]",
    descriptionClassName: "mt-4 max-w-2xl text-sm font-medium leading-7 text-[#E9E0C9]/70 sm:text-base",
    hoursCardClassName: "mt-8 rounded-xl border border-[#C9A24B]/20 bg-[#C9A24B]/10 p-5 sm:p-6",
    hoursIconChipClassName: "grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#C9A24B] text-[#1E160C]",
    hoursLabelClassName: "block break-words text-[11px] font-black uppercase tracking-[0.2em] text-[#C9A24B]/80 sm:text-xs",
    hoursValueClassName: "mt-2 block break-words text-sm font-black leading-7 text-[#F4EFE4] sm:text-base",
    sideColumnClassName: "space-y-6",
    cardClassName: "min-w-0 rounded-xl border border-[#C9A24B]/15 bg-white/[0.04] p-5 shadow-lg backdrop-blur-xl sm:p-7",
    cardHeadingClassName: "break-words text-lg font-black text-[#F4EFE4] sm:text-xl",
    contactIconChipClassName:
      "grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10 text-[#C9A24B] transition-colors duration-150 group-hover:bg-[#C9A24B] group-hover:text-[#1E160C]",
    contactLabelClassName: "block text-[11px] font-black uppercase tracking-[0.24em] text-[#C9A24B]/50",
    contactValueClassName: "mt-1 block truncate text-sm font-black text-[#F4EFE4]/90",
    contactLinkClassName:
      "group flex min-w-0 items-center gap-3 rounded-xl border border-[#C9A24B]/15 bg-white/[0.03] p-3.5 transition-colors duration-150 hover:border-[#C9A24B]/40 hover:bg-white/[0.06] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0A08]",
    contactStaticClassName: "flex min-w-0 items-center gap-3 rounded-xl border border-[#C9A24B]/15 bg-white/[0.03] p-3.5",
    socialIconButtonClassName:
      "grid h-12 w-12 place-items-center rounded-xl border border-[#C9A24B]/15 bg-white/[0.03] text-[#C9A24B]/80 shadow-sm backdrop-blur-xl transition-colors duration-150 hover:border-[#C9A24B]/40 hover:bg-[#C9A24B] hover:text-[#1E160C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0A08]",
    bottomBarClassName:
      "relative mt-10 flex min-w-0 flex-col items-stretch justify-between gap-6 border-t border-[#C9A24B]/15 pt-8 text-center sm:mt-12 sm:flex-row sm:items-center sm:text-start",
    poweredByLinkClassName:
      "inline-flex min-w-0 items-center justify-center gap-3 rounded-full border border-[#C9A24B]/20 bg-white/[0.03] px-5 py-2.5 text-xs font-black text-[#F4EFE4]/60 shadow-sm backdrop-blur-xl transition-colors duration-150 hover:border-[#C9A24B]/40 hover:text-[#F4EFE4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0A08] sm:justify-start",
    poweredByIconChipClassName: "grid h-8 w-8 place-items-center rounded-full bg-[#C9A24B]/15 text-[#C9A24B]",
    copyrightClassName: "break-words text-xs font-bold tracking-[0.1em] text-[#F4EFE4]/35 sm:tracking-[0.2em]",
  },

  tastingBanner: {
    wrapperClassName: "mx-auto max-w-7xl px-6 pb-12 sm:px-8 lg:px-14",
    cardClassName: "rounded-xl p-8 text-[#F8F4E9] shadow-[0_20px_60px_rgba(0,0,0,0.35)]",
    titleClassName: "text-2xl font-black tracking-tight",
    descriptionClassName: "mt-3 max-w-2xl text-sm font-medium leading-7 text-[#F4EFE4]/80",
  },
};
