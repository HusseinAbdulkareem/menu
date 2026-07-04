import { api } from "./api";
import type { UserRole } from "./auth.service";
import type { RestaurantData } from "./restaurantSettings.service";

export type RestaurantAccountStatus = "active" | "suspended";

export interface AdminOwner {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  createdAt: string;
}

export interface AdminRestaurant extends RestaurantData {
  status: RestaurantAccountStatus;
  owner: AdminOwner;
}

export interface AdminRestaurantCounts {
  products: number;
  categories: number;
  tables: number;
  menuVisits: number;
}

export interface AdminRestaurantDetail extends AdminRestaurant {
  counts: AdminRestaurantCounts;
}

export interface AdminUserRestaurant {
  id: string;
  nameAr: string;
  nameEn: string;
  slug: string;
  status: RestaurantAccountStatus;
}

export interface AdminUser {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
  restaurant: AdminUserRestaurant | null;
}

export interface AdminPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface AdminRestaurantFilters {
  search?: string;
  status?: RestaurantAccountStatus;
  page?: number;
  limit?: number;
}

export interface CreateRestaurantPayload {
  nameAr: string;
  nameEn: string;
  ownerFullName: string;
  ownerEmail: string;
}

export interface CreateRestaurantResult {
  restaurant: AdminRestaurant;
  credentials: {
    email: string;
    temporaryPassword: string;
  };
}

export interface UpdateRestaurantAdminPayload {
  restaurant?: Partial<
    Omit<RestaurantData, "id" | "userId" | "slug" | "createdAt" | "updatedAt">
  >;
  owner?: {
    fullName?: string;
    email?: string;
  };
  status?: RestaurantAccountStatus;
}

export interface LoginAsResult {
  token: string;
  restaurant: {
    id: string;
    nameAr: string;
    nameEn: string;
    slug: string;
  };
  owner: AdminOwner;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export const adminService = {
  getRestaurants: async (
    filters: AdminRestaurantFilters = {},
  ): Promise<{ restaurants: AdminRestaurant[]; pagination: AdminPagination }> => {
    const params: Record<string, string> = {};
    if (filters.search) params.search = filters.search;
    if (filters.status) params.status = filters.status;
    if (filters.page) params.page = String(filters.page);
    if (filters.limit) params.limit = String(filters.limit);
    const res = await api.get<
      ApiResponse<{ restaurants: AdminRestaurant[]; pagination: AdminPagination }>
    >("/admin/restaurants", { params });
    return res.data.data;
  },

  getRestaurant: async (id: string): Promise<AdminRestaurantDetail> => {
    const res = await api.get<ApiResponse<AdminRestaurantDetail>>(
      `/admin/restaurants/${id}`,
    );
    return res.data.data;
  },

  createRestaurant: async (
    payload: CreateRestaurantPayload,
  ): Promise<CreateRestaurantResult> => {
    const res = await api.post<ApiResponse<CreateRestaurantResult>>(
      "/admin/restaurants",
      payload,
    );
    return res.data.data;
  },

  updateRestaurant: async (
    id: string,
    payload: UpdateRestaurantAdminPayload,
  ): Promise<AdminRestaurant> => {
    const res = await api.patch<ApiResponse<AdminRestaurant>>(
      `/admin/restaurants/${id}`,
      payload,
    );
    return res.data.data;
  },

  suspendRestaurant: async (
    id: string,
  ): Promise<{ id: string; status: RestaurantAccountStatus }> => {
    const res = await api.delete<ApiResponse<{ id: string; status: RestaurantAccountStatus }>>(
      `/admin/restaurants/${id}`,
    );
    return res.data.data;
  },

  loginAs: async (id: string): Promise<LoginAsResult> => {
    const res = await api.post<ApiResponse<LoginAsResult>>(
      `/admin/restaurants/${id}/login-as`,
    );
    return res.data.data;
  },

  getUsers: async (): Promise<AdminUser[]> => {
    const res = await api.get<ApiResponse<AdminUser[]>>("/admin/users");
    return res.data.data;
  },
};
