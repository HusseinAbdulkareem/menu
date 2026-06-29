import { api } from "./api";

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
  instagram: string | null;
  facebook: string | null;
  tiktok: string | null;
  website: string | null;
  primaryColor: string | null;
  secondaryColor: string | null;
  selectedTemplateId: string | null;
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
  instagram?: string | null;
  facebook?: string | null;
  tiktok?: string | null;
  website?: string | null;
  primaryColor?: string;
  secondaryColor?: string;
  selectedTemplateId?: string | null;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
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
