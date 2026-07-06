import type { MenuTheme } from "./types";

/**
 * Fast Food — bold, high-contrast, red/yellow, compact layout, thick borders
 * and hard offset shadows for a punchy, high-energy feel.
 */
export const fastFoodTheme: MenuTheme = {
  id: "fastFood",
  name: "Fast Food",

  colors: {
    primaryFallback: "#E11D2E",
    accent: "#FFC400",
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
    md: "shadow-[4px_4px_0_#1A1204]",
    lg: "shadow-[6px_6px_0_#1A1204]",
  },

  spacing: {
    density: "cozy",
    firstSectionSpacingClassName: "mt-3",
    secondarySectionSpacingClassName: "mt-5",
    sectionSpacingClassName: "mt-6",
  },

  background: {
    rootClassName: "min-h-screen bg-[#FFF7E0] text-[#1A1204]",
    innerClassName: "mx-auto min-h-screen w-full overflow-hidden bg-[#FFF7E0]",
  },

  hero: {
    sectionClassName: "relative isolate overflow-hidden bg-[#C8102E] text-white",
    baseGradientClassName:
      "absolute inset-0 bg-[linear-gradient(135deg,#E11D2E_0%,#B00E22_60%,#7A0916_100%)]",
    imageOverlayClassName:
      "absolute inset-0 bg-[linear-gradient(90deg,rgba(20,4,6,0.82),rgba(20,4,6,0.3)_48%,rgba(20,4,6,0.82)),linear-gradient(0deg,rgba(20,4,6,0.55),rgba(20,4,6,0.05)_42%,rgba(20,4,6,0.6))]",
    containerClassName:
      "relative mx-auto flex min-h-[320px] w-full max-w-7xl flex-col px-4 sm:min-h-[360px] sm:px-6 lg:px-8",
    topBarClassName: "flex h-14 items-center justify-between gap-4 border-b-4 border-[#FFC400] text-xs font-black uppercase",
    langToggleClassName:
      "inline-flex items-center gap-2 rounded-md border-2 border-[#FFC400] bg-black/30 px-3 py-1.5 text-[#FFC400] transition-colors duration-150 hover:bg-[#FFC400] hover:text-[#1A1204] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC400]",
    statusDotBaseClassName: "h-2.5 w-2.5 rounded-full",
    statusDotOpenClassName: "bg-[#FFC400]",
    statusDotClosedClassName: "bg-white",
    contentWrapperClassName: "flex flex-1 items-center py-8 sm:py-10",
    eyebrowClassName: "mb-2 text-xs font-black uppercase tracking-[0.14em] text-[#FFC400]",
    titleClassName: "text-4xl font-black uppercase leading-none tracking-tight sm:text-6xl",
    descriptionClassName: "mt-3 max-w-lg text-sm font-bold leading-6 text-white/90 sm:text-base",
    infoPillsWrapperClassName: "mt-5 flex flex-wrap gap-2",
    infoPillClassName: "inline-flex max-w-full items-center gap-2 rounded-md border-2 border-black/20 bg-black/35 px-3 py-2 text-xs font-black text-white",
    infoPillIconClassName: "text-[#FFC400]",
    actionsWrapperClassName: "mt-4 flex flex-wrap gap-2",
    actionButtonClassName:
      "grid h-10 w-10 place-items-center rounded-md border-2 border-[#FFC400] bg-black/30 text-[#FFC400] transition-colors duration-150 hover:bg-[#FFC400] hover:text-[#1A1204] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC400]",
  },

  pageHeader: {
    eyebrowClassName: "text-xs font-black uppercase tracking-[0.14em] text-[#C8102E]",
    titleClassName: "mt-2 text-2xl font-black uppercase tracking-tight text-[#1A1204]",
    subtitleClassName: "mt-1 inline-flex items-center gap-1.5 text-xs font-bold text-[#6B5A2A]",
  },

  searchBar: {
    wrapperClassName: "group relative block",
    iconWrapperClassName:
      "pointer-events-none absolute top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-md bg-[#C8102E] text-white",
    inputClassName:
      "relative h-[54px] w-full rounded-md border-[3px] border-[#1A1204] bg-white py-3 text-sm font-black text-[#1A1204] outline-none transition-colors duration-150 placeholder:text-[#9A8A5A] focus:border-[#C8102E]",
    clearButtonClassName:
      "absolute top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-md bg-[#1A1204]/10 text-[#1A1204] transition-colors duration-150 hover:bg-[#C8102E] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] focus-visible:ring-offset-2",
  },

  categoryNav: {
    navClassName:
      "sticky top-0 z-40 -mx-4 mt-4 border-y-4 border-[#1A1204] bg-[#FFF7E0]/95 py-3 backdrop-blur-xl sm:-mx-6 lg:-mx-8",
    scrollTrackClassName:
      "w-full overflow-x-auto scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
    itemsWrapperClassName: "flex w-max min-w-full snap-x snap-mandatory gap-2 px-4 py-1 sm:px-6 lg:px-8",
    itemBaseClassName:
      "shrink-0 snap-center rounded-md border-[3px] px-4 py-2 text-xs font-black uppercase outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-[#C8102E] focus-visible:ring-offset-2 sm:px-5",
    itemActiveClassName: "border-[#1A1204] bg-[#FFC400] text-[#1A1204] shadow-[3px_3px_0_#1A1204]",
    itemInactiveClassName: "border-[#1A1204]/70 bg-white text-[#1A1204] hover:bg-[#FFC400]/40",
  },

  sectionTitle: {
    wrapperClassName: "mb-4 text-start md:mb-5",
    markerRowClassName: "mb-2 flex items-center gap-2",
    markerDotClassName: "h-2 w-2 rounded-full bg-[#C8102E]",
    markerLineClassName: "h-1 w-10 bg-[#FFC400]",
    titleClassName: "text-xl font-black uppercase leading-tight tracking-tight text-[#1A1204] md:text-2xl",
    descriptionClassName: "mt-2 max-w-2xl text-xs font-bold leading-6 text-[#6B5A2A] md:text-sm",
  },

  productCard: {
    gridClassName: "grid grid-cols-2 items-stretch gap-3 md:grid-cols-3 md:gap-4",
    containerClassName:
      "group flex h-full w-full flex-col overflow-hidden rounded-md border-[3px] border-[#1A1204] bg-white text-start shadow-[4px_4px_0_#1A1204] transition-transform duration-150 hover:-translate-y-0.5",
    containerFeaturedClassName: "md:grid md:grid-rows-[minmax(0,1fr)_auto]",
    imageWrapperBaseClassName: "relative overflow-hidden bg-[#FFEFC2]",
    imageWrapperFeaturedClassName: "aspect-[16/9] md:aspect-auto md:min-h-[260px]",
    imageWrapperDefaultClassName: "aspect-[4/3]",
    imageOverlayClassName: "absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent",
    imageFallbackWrapperClassName: "relative grid h-full w-full place-items-center bg-gradient-to-br",
    imageFallbackOverlayClassName: "absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.35),transparent_50%)]",
    imageFallbackIconChipClassName: "relative grid h-14 w-14 place-items-center rounded-md border-2 border-white/60 bg-white/20 text-white shadow-sm",
    badgesWrapperClassName: "absolute inset-x-2 top-2 flex flex-wrap gap-1.5 sm:inset-x-2 sm:top-2",
    badges: {
      baseClassName: "inline-flex max-w-full items-center gap-1 rounded-md border-2 border-[#1A1204] px-2 py-1 text-[9px] font-black uppercase shadow-sm sm:text-[10px]",
      unavailableClassName: "bg-white text-[#1A1204]",
      chefClassName: "bg-[#FFC400] text-[#1A1204]",
      newClassName: "bg-sky-300 text-[#04283F]",
      vegetarianClassName: "bg-emerald-300 text-[#053B24]",
      spicyClassName: "bg-[#C8102E] text-white",
    },
    contentWrapperClassName: "flex flex-1 flex-col gap-2 p-3",
    contentWrapperFeaturedClassName: "sm:p-4",
    titleClassName: "font-black uppercase leading-tight tracking-tight text-[#1A1204]",
    titleFeaturedClassName: "text-lg sm:text-xl",
    titleDefaultClassName: "text-xs sm:text-sm",
    descriptionClassName: "mt-1 font-bold leading-5 text-[#6B5A2A]",
    descriptionFeaturedClassName: "line-clamp-2 text-sm",
    descriptionDefaultClassName: "line-clamp-1 text-[11px]",
    priceClassName: "shrink-0 whitespace-nowrap font-black leading-none",
    priceFeaturedClassName: "text-base",
    priceDefaultClassName: "text-xs sm:text-sm",
    sizesWrapperClassName: "mt-auto border-t-2 border-[#1A1204]/15 pt-2",
    sizesLabelClassName: "mb-1.5 text-[10px] font-black uppercase tracking-wide text-[#9A8A5A]",
    sizeRowNameClassName: "min-w-0 truncate font-bold text-[#1A1204]",
    sizeRowPriceClassName: "shrink-0 font-black",
    extrasWrapperClassName: "border-t-2 border-[#1A1204]/15 pt-2",
    extrasLabelClassName: "mb-1.5 text-[10px] font-black uppercase tracking-wide text-[#C8102E]",
    extraRowNameClassName: "min-w-0 truncate font-bold text-[#7A0916]",
    extraRowPriceClassName: "shrink-0 font-black text-[#C8102E]",
  },

  footer: {
    footerClassName: "mt-10 overflow-hidden rounded-t-xl border-t-4 border-[#FFC400] bg-[#1A1204] text-white shadow-lg sm:mt-12",
    containerClassName: "relative mx-auto max-w-7xl px-4 py-8 sm:px-7 sm:py-10 lg:px-10 lg:py-12",
    glowPrimaryClassName:
      "pointer-events-none absolute left-1/2 top-0 h-72 w-[min(42rem,120vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(200,16,46,0.28)_0%,rgba(200,16,46,0)_70%)]",
    glowSecondaryClassName:
      "pointer-events-none absolute -bottom-24 right-10 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(255,196,0,0.16)_0%,rgba(255,196,0,0)_70%)]",
    gridClassName: "relative grid min-w-0 gap-5 sm:gap-7 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start",
    infoCardClassName: "min-w-0 rounded-md border-2 border-white/15 bg-white/[0.06] p-4 shadow-lg sm:p-6",
    infoLabelClassName: "mb-4 break-words text-[11px] font-black uppercase tracking-[0.14em] text-[#FFC400] sm:text-xs",
    logoFrameClassName: "grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-md border-2 border-[#FFC400] bg-white/10 p-1 shadow-sm sm:h-24 sm:w-24",
    logoInnerClassName: "relative h-full w-full overflow-hidden rounded-sm bg-[#2A1D08]",
    logoFallbackClassName: "flex h-full w-full items-center justify-center text-3xl font-black text-[#FFC400] sm:text-4xl",
    nameClassName: "break-words text-2xl font-black uppercase leading-tight tracking-tight text-white sm:text-4xl",
    alternateNameClassName: "mt-2 break-words text-xs font-black uppercase tracking-[0.14em] text-[#FFC400]/85 sm:text-sm",
    descriptionClassName: "mt-3 max-w-2xl text-sm font-bold leading-7 text-white/70 sm:text-base",
    hoursCardClassName: "mt-6 rounded-md border-2 border-[#FFC400]/40 bg-[#FFC400]/10 p-4 sm:p-5",
    hoursIconChipClassName: "grid h-12 w-12 shrink-0 place-items-center rounded-md bg-[#FFC400] text-[#1A1204]",
    hoursLabelClassName: "block break-words text-[11px] font-black uppercase tracking-[0.14em] text-[#FFC400]/85 sm:text-xs",
    hoursValueClassName: "mt-2 block break-words text-sm font-black leading-7 text-white sm:text-base",
    sideColumnClassName: "space-y-4",
    cardClassName: "min-w-0 rounded-md border-2 border-white/15 bg-white/[0.06] p-4 shadow-lg sm:p-5",
    cardHeadingClassName: "break-words text-lg font-black uppercase text-white sm:text-xl",
    contactIconChipClassName:
      "grid h-11 w-11 shrink-0 place-items-center rounded-md bg-white/10 text-[#FFC400] transition-colors duration-150 group-hover:bg-[#FFC400] group-hover:text-[#1A1204]",
    contactLabelClassName: "block text-[11px] font-black uppercase tracking-[0.18em] text-white/45",
    contactValueClassName: "mt-1 block truncate text-sm font-black text-white/90",
    contactLinkClassName:
      "group flex min-w-0 items-center gap-3 rounded-md border-2 border-white/15 bg-white/[0.05] p-3 transition-colors duration-150 hover:border-[#FFC400]/60 hover:bg-white/[0.1] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC400] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1204]",
    contactStaticClassName: "flex min-w-0 items-center gap-3 rounded-md border-2 border-white/15 bg-white/[0.05] p-3",
    socialIconButtonClassName:
      "grid h-12 w-12 place-items-center rounded-md border-2 border-white/15 bg-white/[0.05] text-white/80 shadow-sm transition-colors duration-150 hover:border-[#FFC400]/60 hover:bg-[#FFC400] hover:text-[#1A1204] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC400] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1204]",
    bottomBarClassName:
      "relative mt-7 flex min-w-0 flex-col items-stretch justify-between gap-4 border-t-2 border-white/15 pt-6 text-center sm:mt-8 sm:flex-row sm:items-center sm:text-start",
    poweredByLinkClassName:
      "inline-flex min-w-0 items-center justify-center gap-3 rounded-md border-2 border-white/15 bg-white/[0.05] px-4 py-2.5 text-xs font-black uppercase text-white/60 shadow-sm transition-colors duration-150 hover:border-[#FFC400]/50 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC400] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1204] sm:justify-start",
    poweredByIconChipClassName: "grid h-8 w-8 place-items-center rounded-md bg-[#FFC400]/20 text-[#FFC400]",
    copyrightClassName: "break-words text-xs font-black tracking-[0.06em] text-white/35 sm:tracking-[0.12em]",
  },

  tastingBanner: {
    wrapperClassName: "mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8",
    cardClassName: "rounded-md border-[3px] border-[#1A1204] p-6 text-white shadow-[5px_5px_0_#1A1204]",
    titleClassName: "text-xl font-black uppercase",
    descriptionClassName: "mt-2 max-w-2xl text-sm font-bold leading-6 text-white/90",
  },
};
