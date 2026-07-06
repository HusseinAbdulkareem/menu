import type { MenuTheme } from "./types";

/**
 * Modern Café — bright, minimal, coffee-toned, friendly. Large photos on
 * clean white cards with a warm latte-brown hero and footer.
 */
export const modernCafeTheme: MenuTheme = {
  id: "modernCafe",
  name: "Modern Café",

  colors: {
    primaryFallback: "#B4703B",
    accent: "#8C5A3C",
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
    firstSectionSpacingClassName: "mt-4",
    secondarySectionSpacingClassName: "mt-6",
    sectionSpacingClassName: "mt-7",
  },

  background: {
    rootClassName: "min-h-screen bg-[#FAF6F1] text-[#3B2A20]",
    innerClassName: "mx-auto min-h-screen w-full overflow-hidden bg-[#FAF6F1]",
  },

  hero: {
    sectionClassName: "relative isolate overflow-hidden bg-[#7A5233] text-white",
    baseGradientClassName:
      "absolute inset-0 bg-[linear-gradient(135deg,#8C6440_0%,#6B4A2F_55%,#4E351F_100%)]",
    imageOverlayClassName:
      "absolute inset-0 bg-[linear-gradient(90deg,rgba(74,50,29,0.78),rgba(74,50,29,0.32)_48%,rgba(74,50,29,0.78)),linear-gradient(0deg,rgba(74,50,29,0.5),rgba(74,50,29,0.08)_42%,rgba(74,50,29,0.55))]",
    containerClassName:
      "relative mx-auto flex min-h-[340px] w-full max-w-7xl flex-col px-4 sm:min-h-[380px] sm:px-6 lg:px-8",
    topBarClassName: "flex h-14 items-center justify-between gap-4 border-b border-white/15 text-xs font-bold",
    langToggleClassName:
      "inline-flex items-center gap-2 rounded-2xl bg-white/15 px-3 py-1.5 text-white backdrop-blur-md transition-colors duration-150 hover:bg-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70",
    statusDotBaseClassName: "h-2 w-2 rounded-full",
    statusDotOpenClassName: "bg-lime-300",
    statusDotClosedClassName: "bg-rose-300",
    contentWrapperClassName: "flex flex-1 items-center py-8 sm:py-10",
    eyebrowClassName: "mb-2 text-xs font-black uppercase tracking-[0.2em] text-[#F3D9B8]",
    titleClassName: "text-3xl font-black leading-tight tracking-tight sm:text-4xl",
    descriptionClassName: "mt-3 max-w-lg text-sm font-semibold leading-7 text-white/85 sm:text-base",
    infoPillsWrapperClassName: "mt-5 flex flex-wrap gap-2.5",
    infoPillClassName:
      "inline-flex max-w-full items-center gap-2 rounded-2xl bg-black/20 px-3 py-2 text-xs font-bold text-white/90 backdrop-blur-md",
    infoPillIconClassName: "text-[#F3D9B8]",
    actionsWrapperClassName: "mt-4 flex flex-wrap gap-2.5",
    actionButtonClassName:
      "grid h-9 w-9 place-items-center rounded-2xl border border-white/20 bg-white/15 text-white backdrop-blur-md transition-colors duration-150 hover:bg-[#F3D9B8] hover:text-[#4E351F] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70",
  },

  pageHeader: {
    eyebrowClassName: "text-xs font-black uppercase tracking-[0.16em] text-[#B4703B]",
    titleClassName: "mt-2 text-2xl font-black tracking-tight text-[#3B2A20]",
    subtitleClassName: "mt-1 inline-flex items-center gap-1.5 text-xs font-bold text-[#8A7362]",
  },

  searchBar: {
    wrapperClassName: "group relative block",
    iconWrapperClassName:
      "pointer-events-none absolute top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-2xl bg-[#B4703B] text-white",
    inputClassName:
      "relative h-[52px] w-full rounded-2xl border border-[#E7D9C8] bg-white py-3 text-sm font-bold text-[#3B2A20] outline-none transition-colors duration-150 placeholder:text-[#B7A794] focus:border-[#B4703B]/50",
    clearButtonClassName:
      "absolute top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-2xl bg-[#F1E6D8] text-[#8A7362] transition-colors duration-150 hover:bg-[#B4703B] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B4703B] focus-visible:ring-offset-2",
  },

  categoryNav: {
    navClassName:
      "sticky top-0 z-40 -mx-4 mt-4 border-y border-[#EADFCF] bg-[#FAF6F1]/95 py-3 backdrop-blur-xl sm:-mx-6 lg:-mx-8",
    scrollTrackClassName:
      "w-full overflow-x-auto scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
    itemsWrapperClassName: "flex w-max min-w-full snap-x snap-mandatory gap-2 px-4 py-1 sm:px-6 lg:px-8",
    itemBaseClassName:
      "shrink-0 snap-center rounded-2xl border px-4 py-2 text-xs font-black outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-[#B4703B] focus-visible:ring-offset-2 sm:px-5",
    itemActiveClassName: "border-[#B4703B] bg-[#B4703B] text-white shadow-sm",
    itemInactiveClassName: "border-[#EADFCF] bg-white text-[#8A7362] hover:border-[#B4703B]/40 hover:text-[#B4703B]",
  },

  sectionTitle: {
    wrapperClassName: "mb-4 text-start md:mb-5",
    markerRowClassName: "mb-2 flex items-center gap-2",
    markerDotClassName: "h-1.5 w-1.5 rounded-full bg-[#B4703B]",
    markerLineClassName: "h-px w-10 bg-[#B4703B]/50",
    titleClassName: "text-xl font-black leading-tight tracking-tight text-[#3B2A20] md:text-2xl",
    descriptionClassName: "mt-2 max-w-2xl text-xs font-semibold leading-6 text-[#8A7362] md:text-sm",
  },

  productCard: {
    gridClassName: "grid grid-cols-2 items-stretch gap-4 md:grid-cols-3 md:gap-6",
    containerClassName:
      "group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[#EFE5D7] bg-white text-start shadow-sm transition-colors duration-150 hover:border-[#B4703B]/35 hover:shadow-md",
    containerFeaturedClassName: "md:grid md:grid-rows-[minmax(0,1fr)_auto]",
    imageWrapperBaseClassName: "relative overflow-hidden bg-[#F1E6D8]",
    imageWrapperFeaturedClassName: "aspect-[16/9] md:aspect-auto md:min-h-[320px]",
    imageWrapperDefaultClassName: "aspect-[5/4]",
    imageOverlayClassName: "absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-white/10",
    imageFallbackWrapperClassName: "relative grid h-full w-full place-items-center bg-gradient-to-br",
    imageFallbackOverlayClassName:
      "absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.5),transparent_55%)]",
    imageFallbackIconChipClassName:
      "relative grid h-16 w-16 place-items-center rounded-3xl border border-white/50 bg-white/25 text-white shadow-sm backdrop-blur-xl",
    badgesWrapperClassName: "absolute inset-x-2 top-2 flex flex-wrap gap-1.5 sm:inset-x-3 sm:top-3",
    badges: {
      baseClassName:
        "inline-flex max-w-full items-center gap-1 rounded-2xl border px-2 py-1 text-[9px] font-black shadow-sm backdrop-blur-xl sm:text-[10px]",
      unavailableClassName: "border-[#EFE5D7] bg-white/90 text-[#8A7362]",
      chefClassName: "border-[#E9C79A]/80 bg-[#FCEFDA]/95 text-[#8A5A22]",
      newClassName: "border-sky-200/80 bg-sky-50/95 text-sky-700",
      vegetarianClassName: "border-emerald-200/80 bg-emerald-50/95 text-emerald-700",
      spicyClassName: "border-red-200/80 bg-red-50/95 text-red-700",
    },
    contentWrapperClassName: "flex flex-1 flex-col gap-3 p-4",
    contentWrapperFeaturedClassName: "sm:p-5",
    titleClassName: "font-black leading-tight tracking-tight text-[#3B2A20]",
    titleFeaturedClassName: "text-xl sm:text-2xl",
    titleDefaultClassName: "text-sm sm:text-base",
    descriptionClassName: "mt-2 font-semibold leading-5 text-[#8A7362]",
    descriptionFeaturedClassName: "line-clamp-2 text-sm sm:leading-6",
    descriptionDefaultClassName: "line-clamp-2 text-xs",
    priceClassName: "shrink-0 whitespace-nowrap font-black leading-none",
    priceFeaturedClassName: "text-base",
    priceDefaultClassName: "text-xs sm:text-sm",
    sizesWrapperClassName: "mt-auto border-t border-[#F1E6D8] pt-3",
    sizesLabelClassName: "mb-2 text-[10px] font-black uppercase tracking-wide text-[#B7A794] sm:text-[11px]",
    sizeRowNameClassName: "min-w-0 truncate font-bold text-[#3B2A20]",
    sizeRowPriceClassName: "shrink-0 font-black",
    extrasWrapperClassName: "border-t border-[#F1E6D8] pt-3",
    extrasLabelClassName: "mb-2 text-[10px] font-black uppercase tracking-wide text-[#B4703B] sm:text-[11px]",
    extraRowNameClassName: "min-w-0 truncate font-bold text-[#6B4A2F]",
    extraRowPriceClassName: "shrink-0 font-black text-[#B4703B]",
  },

  footer: {
    footerClassName: "mt-14 overflow-hidden rounded-t-[2rem] bg-[#3B2A20] text-white shadow-lg sm:mt-16 sm:rounded-t-[2.5rem]",
    containerClassName: "relative mx-auto max-w-7xl px-4 py-8 sm:px-7 sm:py-10 lg:px-10 lg:py-12",
    glowPrimaryClassName:
      "pointer-events-none absolute left-1/2 top-0 h-72 w-[min(42rem,120vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(180,112,59,0.22)_0%,rgba(180,112,59,0)_70%)]",
    glowSecondaryClassName:
      "pointer-events-none absolute -bottom-24 right-10 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(180,112,59,0.16)_0%,rgba(180,112,59,0)_70%)]",
    gridClassName:
      "relative grid min-w-0 gap-5 sm:gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start",
    infoCardClassName: "min-w-0 rounded-2xl border border-white/10 bg-white/[0.06] p-4 shadow-lg backdrop-blur-xl sm:p-6",
    infoLabelClassName: "mb-4 break-words text-[11px] font-black uppercase tracking-[0.16em] text-[#F3D9B8]/80 sm:text-xs",
    logoFrameClassName:
      "grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-2xl border border-[#F3D9B8]/30 bg-white/10 p-1 shadow-sm sm:h-24 sm:w-24",
    logoInnerClassName: "relative h-full w-full overflow-hidden rounded-xl bg-[#2C1F17]",
    logoFallbackClassName: "flex h-full w-full items-center justify-center text-3xl font-black text-[#F3D9B8] sm:text-4xl",
    nameClassName: "break-words text-2xl font-black leading-tight tracking-tight text-white sm:text-4xl",
    alternateNameClassName: "mt-2 break-words text-xs font-black uppercase tracking-[0.12em] text-[#F3D9B8]/75 sm:text-sm",
    descriptionClassName: "mt-3 max-w-2xl text-sm font-semibold leading-7 text-white/65 sm:text-base",
    hoursCardClassName: "mt-6 rounded-2xl border border-[#F3D9B8]/15 bg-[#F3D9B8]/10 p-4 sm:p-5",
    hoursIconChipClassName: "grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#F3D9B8] text-[#3B2A20]",
    hoursLabelClassName: "block break-words text-[11px] font-black uppercase tracking-[0.12em] text-[#F3D9B8]/75 sm:text-xs",
    hoursValueClassName: "mt-2 block break-words text-sm font-black leading-7 text-white sm:text-base",
    sideColumnClassName: "space-y-4",
    cardClassName: "min-w-0 rounded-2xl border border-white/10 bg-white/[0.06] p-4 shadow-lg backdrop-blur-xl sm:p-5",
    cardHeadingClassName: "break-words text-lg font-black text-white sm:text-xl",
    contactIconChipClassName:
      "grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/10 text-[#F3D9B8] transition-colors duration-150 group-hover:bg-[#F3D9B8] group-hover:text-[#3B2A20]",
    contactLabelClassName: "block text-[11px] font-black uppercase tracking-[0.18em] text-white/40",
    contactValueClassName: "mt-1 block truncate text-sm font-black text-white/85",
    contactLinkClassName:
      "group flex min-w-0 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-3 transition-colors duration-150 hover:border-[#F3D9B8]/40 hover:bg-white/[0.09] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D9B8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#3B2A20]",
    contactStaticClassName: "flex min-w-0 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-3",
    socialIconButtonClassName:
      "grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.05] text-white/70 shadow-sm backdrop-blur-xl transition-colors duration-150 hover:border-[#F3D9B8]/40 hover:bg-[#F3D9B8] hover:text-[#3B2A20] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D9B8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#3B2A20]",
    bottomBarClassName:
      "relative mt-7 flex min-w-0 flex-col items-stretch justify-between gap-4 border-t border-white/10 pt-6 text-center sm:mt-8 sm:flex-row sm:items-center sm:text-start",
    poweredByLinkClassName:
      "inline-flex min-w-0 items-center justify-center gap-3 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2.5 text-xs font-black text-white/55 shadow-sm backdrop-blur-xl transition-colors duration-150 hover:border-[#F3D9B8]/30 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D9B8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#3B2A20] sm:justify-start",
    poweredByIconChipClassName: "grid h-8 w-8 place-items-center rounded-full bg-[#F3D9B8]/15 text-[#F3D9B8]",
    copyrightClassName: "break-words text-xs font-bold tracking-[0.06em] text-white/35 sm:tracking-[0.14em]",
  },

  tastingBanner: {
    wrapperClassName: "mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8",
    cardClassName: "rounded-2xl p-6 text-white shadow-sm",
    titleClassName: "text-xl font-black",
    descriptionClassName: "mt-2 max-w-2xl text-sm font-semibold leading-6 text-white/85",
  },
};
