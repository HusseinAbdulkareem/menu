export interface PublicProduct {
  id: string;
  nameAr: string;
  nameEn: string;
  descriptionAr: string | null;
  descriptionEn: string | null;
  image: string | null;
  price: string;
  isFeatured: boolean;
  isAvailable: boolean;
  optionGroups?: PublicProductOptionGroup[];
  extraGroups?: PublicProductExtraGroup[];
  extrasGroups?: PublicProductExtraGroup[];
}

export interface PublicProductOptionGroup {
  id: string;
  nameAr: string;
  nameEn: string;
  isRequired?: boolean;
  required?: boolean;
  minSelections?: number | null;
  maxSelections?: number | null;
  selectionType?: "single" | "multiple" | string | null;
  sortOrder?: number | null;
  values: PublicProductOptionValue[];
}

export interface PublicProductOptionValue {
  id: string;
  nameAr: string;
  nameEn: string;
  price?: string | number | null;
  priceDelta?: string | number | null;
  additionalPrice?: string | number | null;
  extraPrice?: string | number | null;
  isDefault?: boolean;
  sortOrder?: number | null;
}

export interface PublicProductExtraGroup {
  id: string;
  nameAr: string;
  nameEn: string;
  isRequired?: boolean;
  required?: boolean;
  minSelections?: number | null;
  maxSelections?: number | null;
  sortOrder?: number | null;
  values: PublicProductExtraValue[];
}

export interface PublicProductExtraValue {
  id: string;
  nameAr: string;
  nameEn: string;
  price?: string | number | null;
  priceDelta?: string | number | null;
  additionalPrice?: string | number | null;
  extraPrice?: string | number | null;
  isDefault?: boolean;
  sortOrder?: number | null;
}

export interface PublicCategory {
  id: string;
  nameAr: string;
  nameEn: string;
  sortOrder: number;
  products: PublicProduct[];
}

export type RestaurantStatusValue = "OPEN" | "CLOSED" | "CLOSED_TODAY";

export interface PublicRestaurant {
  id: string;
  slug: string;
  nameAr: string;
  nameEn: string;
  descriptionAr: string | null;
  descriptionEn: string | null;
  logo: string | null;
  coverImage: string | null;
  phone: string | null;
  address: string | null;
  primaryColor: string;
  secondaryColor: string;
  currency: string;
  language: string;
  workingHours: string | null;
  instagram: string | null;
  facebook: string | null;
  tiktok: string | null;
  website: string | null;
  selectedTemplateId: string | null;
  // Live status computed server-side from openingTime/closingTime/closedDays
  // — never recompute this on the client.
  isOpen: boolean;
  status: RestaurantStatusValue;
  nextOpen: string | null;
  nextClose: string | null;
}

export interface PublicMenuData {
  restaurant: PublicRestaurant;
  categories: PublicCategory[];
}

export interface SelectedProduct {
  product: PublicProduct;
  categoryNameAr?: string;
  categoryNameEn?: string;
}

export interface SelectedProductOption {
  groupId: string;
  groupNameAr: string;
  groupNameEn: string;
  valueId: string;
  valueNameAr: string;
  valueNameEn: string;
  price: number;
}

export interface SelectedProductExtra {
  groupId: string;
  groupNameAr: string;
  groupNameEn: string;
  valueId: string;
  valueNameAr: string;
  valueNameEn: string;
  price: number;
}

export interface ProductCustomizationResult {
  product: PublicProduct;
  selectedOptions: SelectedProductOption[];
  selectedExtras: SelectedProductExtra[];
  basePrice: number;
  optionsTotal: number;
  extrasTotal: number;
  total: number;
}

export type MenuLang = "ar" | "en";
