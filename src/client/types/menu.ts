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
}

export interface PublicCategory {
  id: string;
  nameAr: string;
  nameEn: string;
  sortOrder: number;
  products: PublicProduct[];
}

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

export type MenuLang = "ar" | "en";
