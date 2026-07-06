import type { MenuTheme } from "./types";

/**
 * Street Food — urban, dark, high-energy orange with a neon graffiti-inspired
 * accent. Compact, modern food-truck feeling.
 */
export const streetFoodTheme: MenuTheme = {
  id: "streetFood",
  name: "Street Food",

  colors: {
    primaryFallback: "#FF6B00",
    accent: "#FF2E9A",
  },

  typography: {
    fontFamilyClassName: "font-sans",
  },

  radius: {
    none: "rounded-none",
    sm: "rounded-sm",
    md: "rounded-md",
    lg: "rounded-md",
    xl: "rounded-xl",
    pill: "rounded-full",
  },

  shadow: {
    none: "shadow-none",
    sm: "shadow-sm",
    md: "shadow-md",
    lg: "shadow-lg",
  },

  spacing: {
    density: "cozy",
    firstSectionSpacingClassName: "mt-3",
    secondarySectionSpacingClassName: "mt-5",
    sectionSpacingClassName: "mt-6",
  },

  background: {
    rootClassName: "min-h-screen bg-[#141414] text-[#F5F1E8]",
    innerClassName: "mx-auto min-h-screen w-full overflow-hidden bg-[#141414]",
  },

  hero: {
    sectionClassName: "relative isolate overflow-hidden bg-[#1B1B1B] text-white",
    baseGradientClassName: "absolute inset-0 bg-[linear-gradient(135deg,#241A0D_0%,#1B1B1B_55%,#0D0D0D_100%)]",
    imageOverlayClassName:
      "absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,10,0.85),rgba(10,10,10,0.35)_48%,rgba(10,10,10,0.85)),linear-gradient(0deg,rgba(10,10,10,0.6),rgba(10,10,10,0.1)_42%,rgba(10,10,10,0.65))]",
    containerClassName: "relative mx-auto flex min-h-[300px] w-full max-w-7xl flex-col px-4 sm:min-h-[340px] sm:px-6 lg:px-8",
    topBarClassName: "flex h-14 items-center justify-between gap-4 border-b border-[#FF6B00]/30 text-xs font-black uppercase",
    langToggleClassName:
      "inline-flex items-center gap-2 rounded-md bg-[#FF6B00]/15 px-3 py-1.5 text-[#FF6B00] transition-colors duration-150 hover:bg-[#FF6B00] hover:text-[#141414] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00]",
    statusDotBaseClassName: "h-2.5 w-2.5 rounded-full",
    statusDotOpenClassName: "bg-[#39FF88]",
    statusDotClosedClassName: "bg-[#FF2E9A]",
    contentWrapperClassName: "flex flex-1 items-center py-7 sm:py-9",
    eyebrowClassName: "mb-2 text-xs font-black uppercase tracking-[0.2em] text-[#FF6B00]",
    titleClassName: "text-3xl font-black uppercase italic leading-none tracking-tight sm:text-5xl",
    descriptionClassName: "mt-3 max-w-lg text-sm font-bold leading-6 text-white/80 sm:text-base",
    infoPillsWrapperClassName: "mt-4 flex flex-wrap gap-2",
    infoPillClassName: "inline-flex max-w-full items-center gap-2 rounded-md border border-[#FF6B00]/30 bg-black/40 px-3 py-2 text-xs font-black text-white",
    infoPillIconClassName: "text-[#FF6B00]",
    actionsWrapperClassName: "mt-4 flex flex-wrap gap-2",
    actionButtonClassName:
      "grid h-9 w-9 place-items-center rounded-md border border-[#FF6B00]/40 bg-black/30 text-[#FF6B00] transition-colors duration-150 hover:bg-[#FF6B00] hover:text-[#141414] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00]",
  },

  pageHeader: {
    eyebrowClassName: "text-xs font-black uppercase tracking-[0.16em] text-[#FF6B00]",
    titleClassName: "mt-2 text-2xl font-black uppercase italic tracking-tight text-[#F5F1E8]",
    subtitleClassName: "mt-1 inline-flex items-center gap-1.5 text-xs font-bold text-[#A99C86]",
  },

  searchBar: {
    wrapperClassName: "group relative block",
    iconWrapperClassName:
      "pointer-events-none absolute top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-md bg-[#FF6B00] text-[#141414]",
    inputClassName:
      "relative h-[50px] w-full rounded-md border border-[#3A3A3A] bg-[#1F1F1F] py-3 text-sm font-bold text-[#F5F1E8] outline-none transition-colors duration-150 placeholder:text-[#7A7166] focus:border-[#FF6B00]/60",
    clearButtonClassName:
      "absolute top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-md bg-[#2A2A2A] text-[#A99C86] transition-colors duration-150 hover:bg-[#FF6B00] hover:text-[#141414] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1F1F1F]",
  },

  categoryNav: {
    navClassName: "sticky top-0 z-40 -mx-4 mt-4 border-y border-[#2E2E2E] bg-[#141414]/95 py-3 backdrop-blur-xl sm:-mx-6 lg:-mx-8",
    scrollTrackClassName:
      "w-full overflow-x-auto scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
    itemsWrapperClassName: "flex w-max min-w-full snap-x snap-mandatory gap-2 px-4 py-1 sm:px-6 lg:px-8",
    itemBaseClassName:
      "shrink-0 snap-center rounded-md border px-4 py-2 text-xs font-black uppercase outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-[#FF6B00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414] sm:px-5",
    itemActiveClassName: "border-[#FF6B00] bg-[#FF6B00] text-[#141414] shadow-[0_8px_22px_rgba(255,107,0,0.35)]",
    itemInactiveClassName: "border-[#3A3A3A] bg-[#1F1F1F] text-[#C9C0B2] hover:border-[#FF6B00]/50 hover:text-[#FF6B00]",
  },

  sectionTitle: {
    wrapperClassName: "mb-4 text-start md:mb-5",
    markerRowClassName: "mb-2 flex items-center gap-2",
    markerDotClassName: "h-1.5 w-1.5 rounded-full bg-[#FF6B00]",
    markerLineClassName: "h-px w-10 bg-[#FF6B00]/50",
    titleClassName: "text-xl font-black uppercase italic leading-tight tracking-tight text-[#F5F1E8] md:text-2xl",
    descriptionClassName: "mt-2 max-w-2xl text-xs font-bold leading-6 text-[#A99C86] md:text-sm",
  },

  productCard: {
    gridClassName: "grid grid-cols-2 items-stretch gap-3 md:grid-cols-3 md:gap-4",
    containerClassName:
      "group flex h-full w-full flex-col overflow-hidden rounded-md border border-[#2E2E2E] bg-[#1B1B1B] text-start shadow-md transition-colors duration-150 hover:border-[#FF6B00]/50",
    containerFeaturedClassName: "md:grid md:grid-rows-[minmax(0,1fr)_auto]",
    imageWrapperBaseClassName: "relative overflow-hidden bg-[#262626]",
    imageWrapperFeaturedClassName: "aspect-[16/9] md:aspect-auto md:min-h-[260px]",
    imageWrapperDefaultClassName: "aspect-[4/3]",
    imageOverlayClassName: "absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent",
    imageFallbackWrapperClassName: "relative grid h-full w-full place-items-center bg-gradient-to-br",
    imageFallbackOverlayClassName: "absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,107,0,0.25),transparent_55%)]",
    imageFallbackIconChipClassName: "relative grid h-14 w-14 place-items-center rounded-md border border-white/30 bg-white/10 text-white shadow-sm",
    badgesWrapperClassName: "absolute inset-x-2 top-2 flex flex-wrap gap-1.5 sm:inset-x-2 sm:top-2",
    badges: {
      baseClassName: "inline-flex max-w-full items-center gap-1 rounded-md border px-2 py-1 text-[9px] font-black uppercase shadow-sm backdrop-blur-xl sm:text-[10px]",
      unavailableClassName: "border-[#3A3A3A] bg-[#1F1F1F]/90 text-[#A99C86]",
      chefClassName: "border-[#FF6B00]/50 bg-[#FF6B00] text-[#141414]",
      newClassName: "border-[#39FF88]/50 bg-[#173324] text-[#39FF88]",
      vegetarianClassName: "border-emerald-500/40 bg-emerald-950/60 text-emerald-300",
      spicyClassName: "border-[#FF2E9A]/50 bg-[#33091F] text-[#FF2E9A]",
    },
    contentWrapperClassName: "flex flex-1 flex-col gap-2 p-3",
    contentWrapperFeaturedClassName: "sm:p-4",
    titleClassName: "font-black leading-tight tracking-tight text-[#F5F1E8]",
    titleFeaturedClassName: "text-lg sm:text-xl",
    titleDefaultClassName: "text-xs sm:text-sm",
    descriptionClassName: "mt-1 font-bold leading-5 text-[#A99C86]",
    descriptionFeaturedClassName: "line-clamp-2 text-sm",
    descriptionDefaultClassName: "line-clamp-1 text-[11px]",
    priceClassName: "shrink-0 whitespace-nowrap font-black leading-none",
    priceFeaturedClassName: "text-base",
    priceDefaultClassName: "text-xs sm:text-sm",
    sizesWrapperClassName: "mt-auto border-t border-[#2E2E2E] pt-2",
    sizesLabelClassName: "mb-1.5 text-[10px] font-black uppercase tracking-wide text-[#7A7166]",
    sizeRowNameClassName: "min-w-0 truncate font-bold text-[#F5F1E8]",
    sizeRowPriceClassName: "shrink-0 font-black",
    extrasWrapperClassName: "border-t border-[#2E2E2E] pt-2",
    extrasLabelClassName: "mb-1.5 text-[10px] font-black uppercase tracking-wide text-[#FF6B00]",
    extraRowNameClassName: "min-w-0 truncate font-bold text-[#E8D9C6]",
    extraRowPriceClassName: "shrink-0 font-black text-[#FF6B00]",
  },

  footer: {
    footerClassName: "mt-12 overflow-hidden rounded-t-xl border-t border-[#FF6B00]/40 bg-[#0D0D0D] text-white shadow-lg sm:mt-14",
    containerClassName: "relative mx-auto max-w-7xl px-4 py-8 sm:px-7 sm:py-10 lg:px-10 lg:py-12",
    glowPrimaryClassName:
      "pointer-events-none absolute left-1/2 top-0 h-72 w-[min(42rem,120vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,107,0,0.22)_0%,rgba(255,107,0,0)_70%)]",
    glowSecondaryClassName:
      "pointer-events-none absolute -bottom-24 right-10 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(255,46,154,0.16)_0%,rgba(255,46,154,0)_70%)]",
    gridClassName: "relative grid min-w-0 gap-5 sm:gap-7 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start",
    infoCardClassName: "min-w-0 rounded-md border border-white/10 bg-white/[0.05] p-4 shadow-lg sm:p-6",
    infoLabelClassName: "mb-4 break-words text-[11px] font-black uppercase tracking-[0.16em] text-[#FF6B00] sm:text-xs",
    logoFrameClassName: "grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-md border border-[#FF6B00]/40 bg-white/10 p-1 shadow-sm sm:h-24 sm:w-24",
    logoInnerClassName: "relative h-full w-full overflow-hidden rounded-sm bg-[#1B1B1B]",
    logoFallbackClassName: "flex h-full w-full items-center justify-center text-3xl font-black text-[#FF6B00] sm:text-4xl",
    nameClassName: "break-words text-2xl font-black uppercase italic leading-tight tracking-tight text-white sm:text-4xl",
    alternateNameClassName: "mt-2 break-words text-xs font-black uppercase tracking-[0.14em] text-[#FF6B00]/85 sm:text-sm",
    descriptionClassName: "mt-3 max-w-2xl text-sm font-bold leading-7 text-white/65 sm:text-base",
    hoursCardClassName: "mt-6 rounded-md border border-[#FF6B00]/25 bg-[#FF6B00]/10 p-4 sm:p-5",
    hoursIconChipClassName: "grid h-12 w-12 shrink-0 place-items-center rounded-md bg-[#FF6B00] text-[#141414]",
    hoursLabelClassName: "block break-words text-[11px] font-black uppercase tracking-[0.14em] text-[#FF6B00]/85 sm:text-xs",
    hoursValueClassName: "mt-2 block break-words text-sm font-black leading-7 text-white sm:text-base",
    sideColumnClassName: "space-y-4",
    cardClassName: "min-w-0 rounded-md border border-white/10 bg-white/[0.05] p-4 shadow-lg sm:p-5",
    cardHeadingClassName: "break-words text-lg font-black uppercase text-white sm:text-xl",
    contactIconChipClassName:
      "grid h-11 w-11 shrink-0 place-items-center rounded-md bg-white/10 text-[#FF6B00] transition-colors duration-150 group-hover:bg-[#FF6B00] group-hover:text-[#141414]",
    contactLabelClassName: "block text-[11px] font-black uppercase tracking-[0.18em] text-white/40",
    contactValueClassName: "mt-1 block truncate text-sm font-black text-white/85",
    contactLinkClassName:
      "group flex min-w-0 items-center gap-3 rounded-md border border-white/10 bg-white/[0.04] p-3 transition-colors duration-150 hover:border-[#FF6B00]/50 hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D0D0D]",
    contactStaticClassName: "flex min-w-0 items-center gap-3 rounded-md border border-white/10 bg-white/[0.04] p-3",
    socialIconButtonClassName:
      "grid h-12 w-12 place-items-center rounded-md border border-white/10 bg-white/[0.04] text-white/70 shadow-sm transition-colors duration-150 hover:border-[#FF6B00]/50 hover:bg-[#FF6B00] hover:text-[#141414] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D0D0D]",
    bottomBarClassName:
      "relative mt-7 flex min-w-0 flex-col items-stretch justify-between gap-4 border-t border-white/10 pt-6 text-center sm:mt-8 sm:flex-row sm:items-center sm:text-start",
    poweredByLinkClassName:
      "inline-flex min-w-0 items-center justify-center gap-3 rounded-md border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-black uppercase text-white/55 shadow-sm transition-colors duration-150 hover:border-[#FF6B00]/40 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D0D0D] sm:justify-start",
    poweredByIconChipClassName: "grid h-8 w-8 place-items-center rounded-full bg-[#FF6B00]/15 text-[#FF6B00]",
    copyrightClassName: "break-words text-xs font-bold tracking-[0.06em] text-white/35 sm:tracking-[0.12em]",
  },

  tastingBanner: {
    wrapperClassName: "mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8",
    cardClassName: "rounded-md p-6 text-white shadow-md",
    titleClassName: "text-xl font-black uppercase italic",
    descriptionClassName: "mt-2 max-w-2xl text-sm font-bold leading-6 text-white/85",
  },
};
