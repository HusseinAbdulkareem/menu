import { api } from "./api";
import type { UserRole } from "./auth.service";
import type { RestaurantData } from "./restaurantSettings.service";

export type RestaurantAccountStatus = "active" | "suspended";
export type AdminUserStatus = "active" | "suspended";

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
  status: AdminUserStatus;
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

export interface CreateAdminUserPayload {
  fullName: string;
  email: string;
  role: UserRole;
  restaurantId?: string | null;
}

export interface UpdateAdminUserPayload {
  fullName?: string;
  email?: string;
  role?: UserRole;
  restaurantId?: string | null;
}

export interface CreateAdminUserResult {
  user: AdminUser;
  temporaryPassword: string;
}

export interface ResetAdminUserPasswordResult {
  temporaryPassword: string;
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

interface AdminUsersResponse {
  users: AdminUser[];
  pagination?: AdminPagination;
}

const normalizeAdminUsers = (data: AdminUser[] | AdminUsersResponse): AdminUser[] => {
  if (Array.isArray(data)) return data;
  return data.users;
};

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
    const res = await api.get<ApiResponse<AdminUser[] | AdminUsersResponse>>(
      "/admin/users",
    );
    return normalizeAdminUsers(res.data.data);
  },

  createUser: async (
    payload: CreateAdminUserPayload,
  ): Promise<CreateAdminUserResult> => {
    const res = await api.post<ApiResponse<CreateAdminUserResult>>(
      "/admin/users",
      payload,
    );
    return res.data.data;
  },

  updateUser: async (
    id: string,
    payload: UpdateAdminUserPayload,
  ): Promise<AdminUser> => {
    const res = await api.patch<ApiResponse<AdminUser>>(
      `/admin/users/${id}`,
      payload,
    );
    return res.data.data;
  },

  updateUserStatus: async (
    id: string,
    status: AdminUserStatus,
  ): Promise<AdminUser> => {
    const res = await api.patch<ApiResponse<AdminUser>>(
      `/admin/users/${id}/status`,
      { status },
    );
    return res.data.data;
  },

  resetUserPassword: async (
    id: string,
  ): Promise<ResetAdminUserPasswordResult> => {
    const res = await api.post<ApiResponse<ResetAdminUserPasswordResult>>(
      `/admin/users/${id}/reset-password`,
    );
    return res.data.data;
  },
};
