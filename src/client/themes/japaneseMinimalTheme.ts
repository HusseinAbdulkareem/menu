import type { MenuTheme } from "./types";

/**
 * Japanese Minimal — white, near-square geometry, thin hairline borders,
 * tiny shadows and generous whitespace for a calm, zen feeling. A single
 * restrained red accent stands in for a hanko seal.
 */
export const japaneseMinimalTheme: MenuTheme = {
  id: "japaneseMinimal",
  name: "Japanese Minimal",

  colors: {
    primaryFallback: "#1F1F1F",
    accent: "#C1272D",
  },

  typography: {
    fontFamilyClassName: "font-sans",
  },

  radius: {
    none: "rounded-none",
    sm: "rounded-none",
    md: "rounded-none",
    lg: "rounded-none",
    xl: "rounded-none",
    pill: "rounded-full",
  },

  shadow: {
    none: "shadow-none",
    sm: "shadow-[0_1px_2px_rgba(0,0,0,0.04)]",
    md: "shadow-[0_2px_6px_rgba(0,0,0,0.06)]",
    lg: "shadow-[0_4px_10px_rgba(0,0,0,0.08)]",
  },

  spacing: {
    density: "spacious",
    firstSectionSpacingClassName: "mt-8",
    secondarySectionSpacingClassName: "mt-12",
    sectionSpacingClassName: "mt-14",
  },

  background: {
    rootClassName: "min-h-screen bg-white text-[#1F1F1F]",
    innerClassName: "mx-auto min-h-screen w-full overflow-hidden bg-white",
  },

  hero: {
    sectionClassName: "relative isolate overflow-hidden bg-[#111111] text-white",
    baseGradientClassName: "absolute inset-0 bg-[#111111]",
    imageOverlayClassName: "absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.75),rgba(0,0,0,0.25)_50%,rgba(0,0,0,0.75))]",
    containerClassName: "relative mx-auto flex min-h-[380px] w-full max-w-7xl flex-col px-6 sm:min-h-[440px] sm:px-10 lg:px-16",
    topBarClassName: "flex h-14 items-center justify-between gap-4 border-b border-white/15 text-xs font-medium uppercase tracking-[0.2em]",
    langToggleClassName:
      "inline-flex items-center gap-2 border border-white/30 px-3 py-1.5 text-white transition-colors duration-150 hover:bg-white hover:text-[#111111] focus:outline-none focus-visible:ring-1 focus-visible:ring-white",
    statusDotBaseClassName: "h-1.5 w-1.5 rounded-full",
    statusDotOpenClassName: "bg-white",
    statusDotClosedClassName: "bg-white/40",
    contentWrapperClassName: "flex flex-1 items-center py-14 sm:py-16",
    eyebrowClassName: "mb-4 text-xs font-medium uppercase tracking-[0.4em] text-white/60",
    titleClassName: "text-4xl font-semibold leading-tight tracking-tight sm:text-6xl",
    descriptionClassName: "mt-5 max-w-lg text-sm font-normal leading-8 text-white/70 sm:text-base",
    infoPillsWrapperClassName: "mt-8 flex flex-wrap gap-2",
    infoPillClassName: "inline-flex max-w-full items-center gap-2 border border-white/20 px-3 py-2 text-xs font-medium text-white/80",
    infoPillIconClassName: "text-white/70",
    actionsWrapperClassName: "mt-6 flex flex-wrap gap-2",
    actionButtonClassName:
      "grid h-9 w-9 place-items-center border border-white/20 text-white transition-colors duration-150 hover:bg-white hover:text-[#111111] focus:outline-none focus-visible:ring-1 focus-visible:ring-white",
  },

  pageHeader: {
    eyebrowClassName: "text-xs font-medium uppercase tracking-[0.3em] text-[#8A8A8A]",
    titleClassName: "mt-3 text-2xl font-semibold tracking-tight text-[#1F1F1F]",
    subtitleClassName: "mt-2 inline-flex items-center gap-1.5 text-xs font-normal text-[#8A8A8A]",
  },

  searchBar: {
    wrapperClassName: "group relative block",
    iconWrapperClassName: "pointer-events-none absolute top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center text-[#1F1F1F]",
    inputClassName:
      "relative h-[50px] w-full border-b border-[#D9D9D9] bg-transparent py-3 text-sm font-medium text-[#1F1F1F] outline-none transition-colors duration-150 placeholder:text-[#B0B0B0] focus:border-[#1F1F1F]",
    clearButtonClassName:
      "absolute top-1/2 z-10 grid h-8 w-8 -translate-y-1/2 place-items-center text-[#8A8A8A] transition-colors duration-150 hover:text-[#1F1F1F] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#1F1F1F]",
  },

  categoryNav: {
    navClassName: "sticky top-0 z-40 -mx-4 mt-6 border-y border-[#EDEDED] bg-white/95 py-4 backdrop-blur-xl sm:-mx-6 lg:-mx-8",
    scrollTrackClassName:
      "w-full overflow-x-auto scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
    itemsWrapperClassName: "flex w-max min-w-full snap-x snap-mandatory gap-6 px-4 py-1 sm:px-6 lg:px-8",
    itemBaseClassName:
      "shrink-0 snap-center border-b-2 border-transparent px-1 pb-1 text-xs font-medium uppercase tracking-wide outline-none transition-colors duration-150 focus-visible:ring-1 focus-visible:ring-[#1F1F1F] sm:text-sm",
    itemActiveClassName: "border-[#1F1F1F] text-[#1F1F1F]",
    itemInactiveClassName: "text-[#B0B0B0] hover:text-[#1F1F1F]",
  },

  sectionTitle: {
    wrapperClassName: "mb-6 text-start md:mb-8",
    markerRowClassName: "mb-3 flex items-center gap-2",
    markerDotClassName: "h-1.5 w-1.5 rounded-full bg-[#C1272D]",
    markerLineClassName: "h-px w-8 bg-[#D9D9D9]",
    titleClassName: "text-xl font-semibold leading-tight tracking-tight text-[#1F1F1F] md:text-2xl",
    descriptionClassName: "mt-2 max-w-2xl text-xs font-normal leading-6 text-[#8A8A8A] md:text-sm",
  },

  productCard: {
    gridClassName: "grid grid-cols-2 items-stretch gap-6 md:grid-cols-3 md:gap-8",
    containerClassName:
      "group flex h-full w-full flex-col overflow-hidden border border-[#EDEDED] bg-white text-start shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors duration-150 hover:border-[#1F1F1F]/30",
    containerFeaturedClassName: "md:grid md:grid-rows-[minmax(0,1fr)_auto]",
    imageWrapperBaseClassName: "relative overflow-hidden bg-[#F7F7F7]",
    imageWrapperFeaturedClassName: "aspect-[16/9] md:aspect-auto md:min-h-[280px]",
    imageWrapperDefaultClassName: "aspect-[4/3]",
    imageOverlayClassName: "absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-transparent",
    imageFallbackWrapperClassName: "relative grid h-full w-full place-items-center bg-gradient-to-br",
    imageFallbackOverlayClassName: "absolute inset-0",
    imageFallbackIconChipClassName: "relative grid h-14 w-14 place-items-center border border-white/50 text-white",
    badgesWrapperClassName: "absolute inset-x-2 top-2 flex flex-wrap gap-1.5 sm:inset-x-3 sm:top-3",
    badges: {
      baseClassName: "inline-flex max-w-full items-center gap-1 border border-black/10 bg-white/95 px-2 py-1 text-[9px] font-medium uppercase tracking-wide sm:text-[10px]",
      unavailableClassName: "text-[#8A8A8A]",
      chefClassName: "text-[#C1272D]",
      newClassName: "text-[#1F1F1F]",
      vegetarianClassName: "text-[#3F6B4F]",
      spicyClassName: "text-[#C1272D]",
    },
    contentWrapperClassName: "flex flex-1 flex-col gap-3 p-5",
    contentWrapperFeaturedClassName: "sm:p-6",
    titleClassName: "font-medium leading-tight tracking-tight text-[#1F1F1F]",
    titleFeaturedClassName: "text-lg sm:text-xl",
    titleDefaultClassName: "text-sm",
    descriptionClassName: "mt-2 font-normal leading-5 text-[#8A8A8A]",
    descriptionFeaturedClassName: "line-clamp-2 text-sm sm:leading-6",
    descriptionDefaultClassName: "line-clamp-2 text-xs",
    priceClassName: "shrink-0 whitespace-nowrap font-semibold leading-none",
    priceFeaturedClassName: "text-base",
    priceDefaultClassName: "text-xs sm:text-sm",
    sizesWrapperClassName: "mt-auto border-t border-[#EDEDED] pt-3",
    sizesLabelClassName: "mb-2 text-[10px] font-medium uppercase tracking-wide text-[#B0B0B0] sm:text-[11px]",
    sizeRowNameClassName: "min-w-0 truncate font-medium text-[#1F1F1F]",
    sizeRowPriceClassName: "shrink-0 font-semibold",
    extrasWrapperClassName: "border-t border-[#EDEDED] pt-3",
    extrasLabelClassName: "mb-2 text-[10px] font-medium uppercase tracking-wide text-[#8A8A8A] sm:text-[11px]",
    extraRowNameClassName: "min-w-0 truncate font-medium text-[#4A4A4A]",
    extraRowPriceClassName: "shrink-0 font-semibold text-[#4A4A4A]",
  },

  footer: {
    footerClassName: "mt-20 overflow-hidden border-t border-[#EDEDED] bg-white text-[#1F1F1F] sm:mt-24",
    containerClassName: "relative mx-auto max-w-7xl px-6 py-14 sm:px-10 sm:py-16 lg:px-16 lg:py-20",
    glowPrimaryClassName: "hidden",
    glowSecondaryClassName: "hidden",
    gridClassName: "relative grid min-w-0 gap-8 sm:gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start",
    infoCardClassName: "min-w-0 border border-[#EDEDED] p-6 sm:p-8",
    infoLabelClassName: "mb-6 break-words text-[11px] font-medium uppercase tracking-[0.3em] text-[#8A8A8A] sm:text-xs",
    logoFrameClassName: "grid h-16 w-16 shrink-0 place-items-center overflow-hidden border border-[#EDEDED] bg-white p-1 sm:h-20 sm:w-20",
    logoInnerClassName: "relative h-full w-full overflow-hidden bg-[#F7F7F7]",
    logoFallbackClassName: "flex h-full w-full items-center justify-center text-2xl font-semibold text-[#1F1F1F] sm:text-3xl",
    nameClassName: "break-words text-2xl font-semibold leading-tight tracking-tight text-[#1F1F1F] sm:text-3xl",
    alternateNameClassName: "mt-2 break-words text-xs font-medium uppercase tracking-[0.2em] text-[#8A8A8A] sm:text-sm",
    descriptionClassName: "mt-4 max-w-2xl text-sm font-normal leading-7 text-[#6A6A6A] sm:text-base",
    hoursCardClassName: "mt-8 border border-[#EDEDED] p-5 sm:p-6",
    hoursIconChipClassName: "grid h-11 w-11 shrink-0 place-items-center border border-[#EDEDED] text-[#1F1F1F]",
    hoursLabelClassName: "block break-words text-[11px] font-medium uppercase tracking-[0.2em] text-[#8A8A8A] sm:text-xs",
    hoursValueClassName: "mt-2 block break-words text-sm font-medium leading-7 text-[#1F1F1F] sm:text-base",
    sideColumnClassName: "space-y-6",
    cardClassName: "min-w-0 border border-[#EDEDED] p-6 sm:p-7",
    cardHeadingClassName: "break-words text-lg font-semibold text-[#1F1F1F] sm:text-xl",
    contactIconChipClassName:
      "grid h-10 w-10 shrink-0 place-items-center border border-[#EDEDED] text-[#1F1F1F] transition-colors duration-150 group-hover:bg-[#1F1F1F] group-hover:text-white",
    contactLabelClassName: "block text-[11px] font-medium uppercase tracking-[0.24em] text-[#B0B0B0]",
    contactValueClassName: "mt-1 block truncate text-sm font-medium text-[#1F1F1F]",
    contactLinkClassName:
      "group flex min-w-0 items-center gap-3 border border-[#EDEDED] p-3.5 transition-colors duration-150 hover:border-[#1F1F1F] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#1F1F1F]",
    contactStaticClassName: "flex min-w-0 items-center gap-3 border border-[#EDEDED] p-3.5",
    socialIconButtonClassName:
      "grid h-11 w-11 place-items-center border border-[#EDEDED] text-[#1F1F1F] transition-colors duration-150 hover:bg-[#1F1F1F] hover:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-[#1F1F1F]",
    bottomBarClassName:
      "relative mt-10 flex min-w-0 flex-col items-stretch justify-between gap-6 border-t border-[#EDEDED] pt-8 text-center sm:mt-12 sm:flex-row sm:items-center sm:text-start",
    poweredByLinkClassName:
      "inline-flex min-w-0 items-center justify-center gap-3 border border-[#EDEDED] px-4 py-2.5 text-xs font-medium text-[#8A8A8A] transition-colors duration-150 hover:border-[#1F1F1F] hover:text-[#1F1F1F] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#1F1F1F] sm:justify-start",
    poweredByIconChipClassName: "grid h-7 w-7 place-items-center border border-[#EDEDED] text-[#1F1F1F]",
    copyrightClassName: "break-words text-xs font-normal tracking-[0.1em] text-[#B0B0B0] sm:tracking-[0.16em]",
  },

  tastingBanner: {
    wrapperClassName: "mx-auto max-w-7xl px-6 pb-14 sm:px-10 lg:px-16",
    cardClassName: "border-y border-black/10 p-8 text-white",
    titleClassName: "text-xl font-semibold tracking-tight",
    descriptionClassName: "mt-3 max-w-2xl text-sm font-normal leading-7 text-white/80",
  },
};
