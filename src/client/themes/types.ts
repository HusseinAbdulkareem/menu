/**
 * Menu Theme Engine — type definitions.
 *
 * A `MenuTheme` is a pure data object: Tailwind utility-class strings (plus a
 * handful of raw color values needed for inline `style` usage) that give the
 * public menu its visual identity. Components read these tokens through
 * `useMenuTheme()` instead of hardcoding classes, so a new theme is added by
 * writing a new `MenuTheme` object and registering it — never by branching
 * component code or duplicating a component per look.
 *
 * Every field here holds a *complete* className string (not a fragment to be
 * concatenated at runtime) so Tailwind's static content scanner can always
 * find the literal class names inside the theme file that defines them.
 */

export interface MenuThemeColors {
  /** Fallback brand color used when a restaurant has no primaryColor set. */
  primaryFallback: string;
  /** Secondary accent used for banners/fallbacks distinct from primaryFallback. */
  accent: string;
}

export interface MenuThemeTypography {
  /** Base font-family utility class applied at the menu root. */
  fontFamilyClassName: string;
}

/**
 * Reference scale for border radii. Component tokens below already embed the
 * concrete rounded-* class they use; this scale exists so a new theme can be
 * authored consistently and so the "radius" dimension is an explicit,
 * independently documented part of the design system.
 */
export interface MenuThemeRadiusScale {
  none: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
  pill: string;
}

/** Reference scale for shadows — see MenuThemeRadiusScale for rationale. */
export interface MenuThemeShadowScale {
  none: string;
  sm: string;
  md: string;
  lg: string;
}

export interface MenuThemeSpacing {
  /** Named density this theme targets — informational for future themes. */
  density: "cozy" | "comfortable" | "spacious";
  /** Gap applied before the first content section under the category nav. */
  firstSectionSpacingClassName: string;
  /** Gap applied between the "Chef's Choice" and "Most Ordered" sections. */
  secondarySectionSpacingClassName: string;
  /** Gap applied between subsequent category sections. */
  sectionSpacingClassName: string;
}

export interface MenuThemeBackground {
  /** Outer page wrapper (min-height, base text color, page background). */
  rootClassName: string;
  /** Inner wrapper that clips/centers page content. */
  innerClassName: string;
}

export interface MenuThemeHero {
  sectionClassName: string;
  baseGradientClassName: string;
  imageOverlayClassName: string;
  containerClassName: string;
  topBarClassName: string;
  langToggleClassName: string;
  statusDotBaseClassName: string;
  statusDotOpenClassName: string;
  statusDotClosedClassName: string;
  contentWrapperClassName: string;
  eyebrowClassName: string;
  titleClassName: string;
  descriptionClassName: string;
  infoPillsWrapperClassName: string;
  infoPillClassName: string;
  infoPillIconClassName: string;
  actionsWrapperClassName: string;
  actionButtonClassName: string;
}

export interface MenuThemePageHeader {
  eyebrowClassName: string;
  titleClassName: string;
  subtitleClassName: string;
}

export interface MenuThemeSearchBar {
  wrapperClassName: string;
  iconWrapperClassName: string;
  inputClassName: string;
  clearButtonClassName: string;
}

export interface MenuThemeCategoryNav {
  navClassName: string;
  scrollTrackClassName: string;
  itemsWrapperClassName: string;
  itemBaseClassName: string;
  itemActiveClassName: string;
  itemInactiveClassName: string;
}

export interface MenuThemeSectionTitle {
  wrapperClassName: string;
  markerRowClassName: string;
  markerDotClassName: string;
  markerLineClassName: string;
  titleClassName: string;
  descriptionClassName: string;
}

export interface MenuThemeBadges {
  baseClassName: string;
  unavailableClassName: string;
  chefClassName: string;
  newClassName: string;
  vegetarianClassName: string;
  spicyClassName: string;
}

export interface MenuThemeProductCard {
  gridClassName: string;
  containerClassName: string;
  containerFeaturedClassName: string;
  imageWrapperBaseClassName: string;
  imageWrapperFeaturedClassName: string;
  imageWrapperDefaultClassName: string;
  imageOverlayClassName: string;
  imageFallbackWrapperClassName: string;
  imageFallbackOverlayClassName: string;
  imageFallbackIconChipClassName: string;
  badgesWrapperClassName: string;
  badges: MenuThemeBadges;
  contentWrapperClassName: string;
  contentWrapperFeaturedClassName: string;
  titleClassName: string;
  titleFeaturedClassName: string;
  titleDefaultClassName: string;
  descriptionClassName: string;
  descriptionFeaturedClassName: string;
  descriptionDefaultClassName: string;
  priceClassName: string;
  priceFeaturedClassName: string;
  priceDefaultClassName: string;
  sizesWrapperClassName: string;
  sizesLabelClassName: string;
  sizeRowNameClassName: string;
  sizeRowPriceClassName: string;
  extrasWrapperClassName: string;
  extrasLabelClassName: string;
  extraRowNameClassName: string;
  extraRowPriceClassName: string;
}

export interface MenuThemeFooter {
  footerClassName: string;
  containerClassName: string;
  glowPrimaryClassName: string;
  glowSecondaryClassName: string;
  gridClassName: string;
  infoCardClassName: string;
  infoLabelClassName: string;
  logoFrameClassName: string;
  logoInnerClassName: string;
  logoFallbackClassName: string;
  nameClassName: string;
  alternateNameClassName: string;
  descriptionClassName: string;
  hoursCardClassName: string;
  hoursIconChipClassName: string;
  hoursLabelClassName: string;
  hoursValueClassName: string;
  sideColumnClassName: string;
  cardClassName: string;
  cardHeadingClassName: string;
  contactIconChipClassName: string;
  contactLabelClassName: string;
  contactValueClassName: string;
  contactLinkClassName: string;
  contactStaticClassName: string;
  socialIconButtonClassName: string;
  bottomBarClassName: string;
  poweredByLinkClassName: string;
  poweredByIconChipClassName: string;
  copyrightClassName: string;
}

export interface MenuThemeTastingBanner {
  wrapperClassName: string;
  cardClassName: string;
  titleClassName: string;
  descriptionClassName: string;
}

export interface MenuTheme {
  id: string;
  name: string;
  colors: MenuThemeColors;
  typography: MenuThemeTypography;
  radius: MenuThemeRadiusScale;
  shadow: MenuThemeShadowScale;
  spacing: MenuThemeSpacing;
  background: MenuThemeBackground;
  hero: MenuThemeHero;
  pageHeader: MenuThemePageHeader;
  searchBar: MenuThemeSearchBar;
  categoryNav: MenuThemeCategoryNav;
  sectionTitle: MenuThemeSectionTitle;
  productCard: MenuThemeProductCard;
  footer: MenuThemeFooter;
  tastingBanner: MenuThemeTastingBanner;
}
