import { api } from "./api";
import type { MenuTheme } from "@/data/menuThemeMap";

export type Weekday =
  | "Sunday"
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday";

export interface RestaurantData {
  id: string;
  userId: string;
  nameAr: string;
  nameEn: string;
  slug: string;
  descriptionAr: string | null;
  descriptionEn: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  logo: string | null;
  coverImage: string | null;
  currency: string;
  language: string;
  workingHours: string | null;
  openingTime: string | null;
  closingTime: string | null;
  closedDays: Weekday[] | null;
  timezone: string | null;
  instagram: string | null;
  facebook: string | null;
  tiktok: string | null;
  website: string | null;
  primaryColor: string | null;
  secondaryColor: string | null;
  selectedTemplateId: string | null;
  menuTheme: MenuTheme | null;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateRestaurantPayload {
  nameAr?: string;
  nameEn?: string;
  descriptionAr?: string | null;
  descriptionEn?: string | null;
  phone?: string | null;
  email?: string | null;
  address?: string | null;
  logo?: string | null;
  coverImage?: string | null;
  currency?: string;
  language?: string;
  workingHours?: string | null;
  openingTime?: string | null;
  closingTime?: string | null;
  closedDays?: Weekday[] | null;
  timezone?: string | null;
  instagram?: string | null;
  facebook?: string | null;
  tiktok?: string | null;
  website?: string | null;
  primaryColor?: string;
  secondaryColor?: string;
  selectedTemplateId?: string | null;
}

export type RestaurantStatusValue = "OPEN" | "CLOSED" | "CLOSED_TODAY";

export interface RestaurantStatus {
  isOpen: boolean;
  status: RestaurantStatusValue;
  nextOpen: string | null;
  nextClose: string | null;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

interface PublicMenuRestaurant extends RestaurantStatus {
  [key: string]: unknown;
}

export const restaurantSettingsService = {
  get: async (): Promise<RestaurantData> => {
    const res = await api.get<ApiResponse<RestaurantData>>("/restaurants/me");
    return res.data.data;
  },

  update: async (payload: UpdateRestaurantPayload): Promise<RestaurantData> => {
    const res = await api.put<ApiResponse<RestaurantData>>("/restaurants/me", payload);
    return res.data.data;
  },

  updateTheme: async (menuTheme: MenuTheme): Promise<RestaurantData> => {
    const res = await api.patch<ApiResponse<RestaurantData>>("/restaurants/me/template", {
      menuTheme,
    });
    return res.data.data;
  },

  // The live isOpen/status/nextOpen/nextClose fields are only computed on the
  // public menu endpoint (see backend restaurantStatus util) — /restaurants/me
  // only exposes the raw stored hours. Reusing the public endpoint keeps the
  // preview backend-driven instead of duplicating that logic client-side.
  getStatus: async (slug: string): Promise<RestaurantStatus> => {
    const res = await api.get<ApiResponse<{ restaurant: PublicMenuRestaurant }>>(
      `/public/menu/${slug}`,
    );
    const { isOpen, status, nextOpen, nextClose } = res.data.data.restaurant;
    return { isOpen, status, nextOpen, nextClose };
  },

  uploadLogo: async (file: File): Promise<string> => {
    const form = new FormData();
    form.append("file", file);
    const res = await api.post<ApiResponse<{ url: string }>>("/upload/logo", form, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data.data.url;
  },

  uploadCover: async (file: File): Promise<string> => {
    const form = new FormData();
    form.append("file", file);
    const res = await api.post<ApiResponse<{ url: string }>>("/upload/cover", form, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data.data.url;
  },
};
