import { api } from "./api";

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthRestaurant {
  id: string;
  userId: string;
  nameAr: string;
  nameEn: string;
  slug: string;
  descriptionAr: string | null;
  descriptionEn: string | null;
  logo: string | null;
  coverImage: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  website: string | null;
  instagram: string | null;
  facebook: string | null;
  tiktok: string | null;
  primaryColor: string | null;
  secondaryColor: string | null;
  currency: string;
  language: string;
  workingHours: string | null;
  selectedTemplateId: string | null;
  createdAt: string;
  updatedAt: string;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

interface AuthTokenResponse {
  user: AuthUser;
  restaurant: AuthRestaurant;
  token: string;
}

interface AuthMeResponse {
  user: AuthUser;
  restaurant: AuthRestaurant;
}

export const authService = {
  login: async (email: string, password: string): Promise<AuthTokenResponse> => {
    const res = await api.post<ApiResponse<AuthTokenResponse>>("/auth/login", {
      email,
      password,
    });
    return res.data.data;
  },

  register: async (
    fullName: string,
    email: string,
    password: string,
    restaurantName: string,
  ): Promise<AuthTokenResponse> => {
    const res = await api.post<ApiResponse<AuthTokenResponse>>("/auth/register", {
      fullName,
      email,
      password,
      restaurantName,
    });
    return res.data.data;
  },

  me: async (): Promise<AuthMeResponse> => {
    const res = await api.get<ApiResponse<AuthMeResponse>>("/auth/me");
    return res.data.data;
  },
};
