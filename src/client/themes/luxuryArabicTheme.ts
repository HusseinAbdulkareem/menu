import type { MenuTheme } from "./types";

/**
 * Luxury Arabic — warm beige and dark brown with golden accents, evoking a
 * five-star Arabian hotel lobby. Works equally in RTL and LTR since it only
 * overrides tokens; direction handling stays in the components.
 */
export const luxuryArabicTheme: MenuTheme = {
  id: "luxuryArabic",
  name: "Luxury Arabic",

  colors: {
    primaryFallback: "#B8860B",
    accent: "#8B5E2A",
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
    sectionSpacingClassName: "mt-10",
  },

  background: {
    rootClassName: "min-h-screen bg-[#F3E9DA] text-[#3B2A1A]",
    innerClassName: "mx-auto min-h-screen w-full overflow-hidden bg-[#F3E9DA]",
  },

  hero: {
    sectionClassName: "relative isolate overflow-hidden bg-[#2A1D10] text-white",
    baseGradientClassName:
      "absolute inset-0 bg-[linear-gradient(135deg,#3A2814_0%,#22160B_55%,#150D06_100%)]",
    imageOverlayClassName:
      "absolute inset-0 bg-[linear-gradient(90deg,rgba(21,13,6,0.88),rgba(21,13,6,0.4)_48%,rgba(21,13,6,0.88)),linear-gradient(0deg,rgba(21,13,6,0.6),rgba(21,13,6,0.1)_42%,rgba(21,13,6,0.65))]",
    containerClassName:
      "relative mx-auto flex min-h-[400px] w-full max-w-7xl flex-col px-4 sm:min-h-[440px] sm:px-6 lg:px-8",
    topBarClassName: "flex h-14 items-center justify-between gap-4 border-b border-[#C9A24B]/25 text-xs font-bold",
    langToggleClassName:
      "inline-flex items-center gap-2 rounded-full border border-[#C9A24B]/40 bg-white/5 px-3 py-1.5 text-[#F3E9DA] backdrop-blur-md transition-colors duration-150 hover:bg-[#C9A24B]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]/70",
    statusDotBaseClassName: "h-2 w-2 rounded-full",
    statusDotOpenClassName: "bg-[#C9A24B]",
    statusDotClosedClassName: "bg-rose-400",
    contentWrapperClassName: "flex flex-1 items-center py-11 sm:py-14",
    eyebrowClassName: "mb-3 text-xs font-black uppercase tracking-[0.28em] text-[#C9A24B]",
    titleClassName: "text-4xl font-black leading-tight tracking-tight sm:text-6xl",
    descriptionClassName: "mt-4 max-w-lg text-sm font-semibold leading-7 text-[#EFE2C7]/85 sm:text-base",
    infoPillsWrapperClassName: "mt-6 flex flex-wrap gap-2.5",
    infoPillClassName:
      "inline-flex max-w-full items-center gap-2 rounded-full border border-[#C9A24B]/25 bg-black/30 px-3 py-2 text-xs font-bold text-[#F3E9DA]/90 backdrop-blur-md",
    infoPillIconClassName: "text-[#C9A24B]",
    actionsWrapperClassName: "mt-5 flex flex-wrap gap-2.5",
    actionButtonClassName:
      "grid h-9 w-9 place-items-center rounded-full border border-[#C9A24B]/30 bg-white/5 text-[#F3E9DA] backdrop-blur-md transition-colors duration-150 hover:bg-[#C9A24B] hover:text-[#2A1D10] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]/70",
  },

  pageHeader: {
    eyebrowClassName: "text-xs font-black uppercase tracking-[0.24em] text-[#B8860B]",
    titleClassName: "mt-2 text-2xl font-black tracking-tight text-[#3B2A1A]",
    subtitleClassName: "mt-1 inline-flex items-center gap-1.5 text-xs font-bold text-[#8A7256]",
  },

  searchBar: {
    wrapperClassName: "group relative block",
    iconWrapperClassName:
      "pointer-events-none absolute top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-[#B8860B] text-[#2A1D10]",
    inputClassName:
      "relative h-[52px] w-full rounded-full border border-[#E2D2B4] bg-white py-3 text-sm font-bold text-[#3B2A1A] outline-none transition-colors duration-150 placeholder:text-[#B3A182] focus:border-[#B8860B]/50",
    clearButtonClassName:
      "absolute top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-[#EFE2C7] text-[#8A7256] transition-colors duration-150 hover:bg-[#B8860B] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8860B] focus-visible:ring-offset-2",
  },

  categoryNav: {
    navClassName:
      "sticky top-0 z-40 -mx-4 mt-5 border-y border-[#E2D2B4] bg-[#F3E9DA]/95 py-3 backdrop-blur-xl sm:-mx-6 lg:-mx-8",
    scrollTrackClassName:
      "w-full overflow-x-auto scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
    itemsWrapperClassName: "flex w-max min-w-full snap-x snap-mandatory gap-2 px-4 py-1 sm:px-6 lg:px-8",
    itemBaseClassName:
      "shrink-0 snap-center rounded-full border px-4 py-2 text-xs font-black outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-[#B8860B] focus-visible:ring-offset-2 sm:px-5",
    itemActiveClassName: "border-[#B8860B] bg-[#B8860B] text-white shadow-sm",
    itemInactiveClassName: "border-[#E2D2B4] bg-white text-[#8A7256] hover:border-[#B8860B]/40 hover:text-[#B8860B]",
  },

  sectionTitle: {
    wrapperClassName: "mb-4 text-start md:mb-5",
    markerRowClassName: "mb-2 flex items-center gap-2",
    markerDotClassName: "h-1.5 w-1.5 rounded-full bg-[#B8860B]",
    markerLineClassName: "h-px w-10 bg-[#B8860B]/50",
    titleClassName: "text-xl font-black leading-tight tracking-tight text-[#3B2A1A] md:text-2xl",
    descriptionClassName: "mt-2 max-w-2xl text-xs font-semibold leading-6 text-[#8A7256] md:text-sm",
  },

  productCard: {
    gridClassName: "grid grid-cols-2 items-stretch gap-4 md:grid-cols-3 md:gap-6",
    containerClassName:
      "group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[#E2D2B4] bg-white text-start shadow-sm transition-colors duration-150 hover:border-[#B8860B]/45",
    containerFeaturedClassName: "md:grid md:grid-rows-[minmax(0,1fr)_auto]",
    imageWrapperBaseClassName: "relative overflow-hidden bg-[#EFE2C7]",
    imageWrapperFeaturedClassName: "aspect-[16/9] md:aspect-auto md:min-h-[280px]",
    imageWrapperDefaultClassName: "aspect-[4/3]",
    imageOverlayClassName: "absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-white/10",
    imageFallbackWrapperClassName: "relative grid h-full w-full place-items-center bg-gradient-to-br",
    imageFallbackOverlayClassName:
      "absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.4),transparent_52%)]",
    imageFallbackIconChipClassName:
      "relative grid h-16 w-16 place-items-center rounded-2xl border border-white/40 bg-white/20 text-white shadow-sm backdrop-blur-xl",
    badgesWrapperClassName: "absolute inset-x-2 top-2 flex flex-wrap gap-1.5 sm:inset-x-3 sm:top-3",
    badges: {
      baseClassName:
        "inline-flex max-w-full items-center gap-1 rounded-full border px-2 py-1 text-[9px] font-black shadow-sm backdrop-blur-xl sm:text-[10px]",
      unavailableClassName: "border-[#E2D2B4] bg-white/90 text-[#8A7256]",
      chefClassName: "border-[#C9A24B]/60 bg-[#F3E0AE]/95 text-[#6B4E14]",
      newClassName: "border-sky-200/80 bg-sky-50/95 text-sky-700",
      vegetarianClassName: "border-emerald-200/80 bg-emerald-50/95 text-emerald-700",
      spicyClassName: "border-red-200/80 bg-red-50/95 text-red-700",
    },
    contentWrapperClassName: "flex flex-1 flex-col gap-3 p-4",
    contentWrapperFeaturedClassName: "sm:p-5",
    titleClassName: "font-black leading-tight tracking-tight text-[#2E2011]",
    titleFeaturedClassName: "text-xl sm:text-2xl",
    titleDefaultClassName: "text-sm sm:text-base",
    descriptionClassName: "mt-2 font-semibold leading-5 text-[#8A7256]",
    descriptionFeaturedClassName: "line-clamp-2 text-sm sm:leading-6",
    descriptionDefaultClassName: "line-clamp-2 text-xs",
    priceClassName: "shrink-0 whitespace-nowrap font-black leading-none",
    priceFeaturedClassName: "text-base",
    priceDefaultClassName: "text-xs sm:text-sm",
    sizesWrapperClassName: "mt-auto border-t border-[#EFE2C7] pt-3",
    sizesLabelClassName: "mb-2 text-[10px] font-black uppercase tracking-wide text-[#B3A182] sm:text-[11px]",
    sizeRowNameClassName: "min-w-0 truncate font-bold text-[#2E2011]",
    sizeRowPriceClassName: "shrink-0 font-black",
    extrasWrapperClassName: "border-t border-[#EFE2C7] pt-3",
    extrasLabelClassName: "mb-2 text-[10px] font-black uppercase tracking-wide text-[#8A5A22] sm:text-[11px]",
    extraRowNameClassName: "min-w-0 truncate font-bold text-[#4A3410]",
    extraRowPriceClassName: "shrink-0 font-black text-[#8A5A22]",
  },

  footer: {
    footerClassName: "mt-16 overflow-hidden rounded-t-[2rem] bg-[#20150B] text-white shadow-lg sm:mt-20 sm:rounded-t-[2.5rem]",
    containerClassName: "relative mx-auto max-w-7xl px-4 py-10 sm:px-7 sm:py-12 lg:px-10 lg:py-16",
    glowPrimaryClassName:
      "pointer-events-none absolute left-1/2 top-0 h-72 w-[min(42rem,120vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(184,134,11,0.2)_0%,rgba(184,134,11,0)_70%)]",
    glowSecondaryClassName:
      "pointer-events-none absolute -bottom-24 right-10 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(184,134,11,0.14)_0%,rgba(184,134,11,0)_70%)]",
    gridClassName:
      "relative grid min-w-0 gap-5 sm:gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start",
    infoCardClassName:
      "min-w-0 rounded-2xl border border-[#C9A24B]/20 bg-white/[0.05] p-4 shadow-lg backdrop-blur-xl sm:p-7",
    infoLabelClassName:
      "mb-5 break-words text-[11px] font-black uppercase tracking-[0.22em] text-[#C9A24B]/85 sm:text-xs sm:tracking-[0.3em]",
    logoFrameClassName:
      "grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-2xl border border-[#C9A24B]/40 bg-white/10 p-1 shadow-sm sm:h-24 sm:w-24",
    logoInnerClassName: "relative h-full w-full overflow-hidden rounded-xl bg-[#150D06]",
    logoFallbackClassName: "flex h-full w-full items-center justify-center text-3xl font-black text-[#C9A24B] sm:text-4xl",
    nameClassName: "break-words text-2xl font-black leading-tight tracking-tight text-white sm:text-4xl",
    alternateNameClassName: "mt-2 break-words text-xs font-black uppercase tracking-[0.16em] text-[#C9A24B]/80 sm:text-sm",
    descriptionClassName: "mt-4 max-w-2xl text-sm font-semibold leading-7 text-white/65 sm:text-base",
    hoursCardClassName: "mt-7 rounded-2xl border border-[#C9A24B]/20 bg-[#C9A24B]/10 p-4 sm:p-5",
    hoursIconChipClassName: "grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#C9A24B] text-[#20150B]",
    hoursLabelClassName: "block break-words text-[11px] font-black uppercase tracking-[0.16em] text-[#C9A24B]/80 sm:text-xs",
    hoursValueClassName: "mt-2 block break-words text-sm font-black leading-7 text-white sm:text-base",
    sideColumnClassName: "space-y-5",
    cardClassName: "min-w-0 rounded-2xl border border-[#C9A24B]/20 bg-white/[0.05] p-4 shadow-lg backdrop-blur-xl sm:p-6",
    cardHeadingClassName: "break-words text-lg font-black text-white sm:text-xl",
    contactIconChipClassName:
      "grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/10 text-[#C9A24B] transition-colors duration-150 group-hover:bg-[#C9A24B] group-hover:text-[#20150B]",
    contactLabelClassName: "block text-[11px] font-black uppercase tracking-[0.2em] text-white/40",
    contactValueClassName: "mt-1 block truncate text-sm font-black text-white/85",
    contactLinkClassName:
      "group flex min-w-0 items-center gap-3 rounded-2xl border border-[#C9A24B]/15 bg-white/[0.04] p-3 transition-colors duration-150 hover:border-[#C9A24B]/40 hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#20150B]",
    contactStaticClassName: "flex min-w-0 items-center gap-3 rounded-2xl border border-[#C9A24B]/15 bg-white/[0.04] p-3",
    socialIconButtonClassName:
      "grid h-12 w-12 place-items-center rounded-2xl border border-[#C9A24B]/15 bg-white/[0.04] text-white/70 shadow-sm backdrop-blur-xl transition-colors duration-150 hover:border-[#C9A24B]/40 hover:bg-[#C9A24B] hover:text-[#20150B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#20150B]",
    bottomBarClassName:
      "relative mt-8 flex min-w-0 flex-col items-stretch justify-between gap-5 border-t border-[#C9A24B]/15 pt-7 text-center sm:mt-10 sm:flex-row sm:items-center sm:text-start",
    poweredByLinkClassName:
      "inline-flex min-w-0 items-center justify-center gap-3 rounded-full border border-[#C9A24B]/20 bg-white/[0.04] px-4 py-2.5 text-xs font-black text-white/55 shadow-sm backdrop-blur-xl transition-colors duration-150 hover:border-[#C9A24B]/40 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#20150B] sm:justify-start",
    poweredByIconChipClassName: "grid h-8 w-8 place-items-center rounded-full bg-[#C9A24B]/15 text-[#C9A24B]",
    copyrightClassName: "break-words text-xs font-bold tracking-[0.08em] text-white/35 sm:tracking-[0.16em]",
  },

  tastingBanner: {
    wrapperClassName: "mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8",
    cardClassName: "rounded-2xl p-6 text-white shadow-sm",
    titleClassName: "text-xl font-black",
    descriptionClassName: "mt-2 max-w-2xl text-sm font-semibold leading-6 text-white/85",
  },
};
