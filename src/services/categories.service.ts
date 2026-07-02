import { api } from "./api";

export type AvailabilityMode = "always" | "scheduled";

export interface CategoryData {
  id: string;
  restaurantId: string;
  nameAr: string;
  nameEn: string;
  sortOrder: number;
  availabilityMode: AvailabilityMode;
  availableFrom: string | null;
  availableTo: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCategoryPayload {
  nameAr: string;
  nameEn: string;
  sortOrder?: number;
  availabilityMode?: AvailabilityMode;
  availableFrom?: string | null;
  availableTo?: string | null;
}

export interface UpdateCategoryPayload {
  nameAr?: string;
  nameEn?: string;
  sortOrder?: number;
  availabilityMode?: AvailabilityMode;
  availableFrom?: string | null;
  availableTo?: string | null;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export const categoriesService = {
  getAll: async (): Promise<CategoryData[]> => {
    const res = await api.get<ApiResponse<CategoryData[]>>("/categories");
    return res.data.data;
  },

  create: async (payload: CreateCategoryPayload): Promise<CategoryData> => {
    const res = await api.post<ApiResponse<CategoryData>>("/categories", payload);
    return res.data.data;
  },

  update: async (id: string, payload: UpdateCategoryPayload): Promise<CategoryData> => {
    const res = await api.put<ApiResponse<CategoryData>>(`/categories/${id}`, payload);
    return res.data.data;
  },

  remove: async (id: string): Promise<void> => {
    await api.delete(`/categories/${id}`);
  },
};
