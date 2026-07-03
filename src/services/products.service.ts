import { api } from "./api";

export type FeaturedType = "none" | "chef_choice" | "most_ordered";

export interface ProductData {
  id: string;
  restaurantId: string;
  categoryId: string | null;
  nameAr: string;
  nameEn: string;
  descriptionAr: string | null;
  descriptionEn: string | null;
  price: number;
  image: string | null;
  isAvailable: boolean;
  isFeatured: boolean;
  featuredType: FeaturedType;
  createdAt: string;
  updatedAt: string;
}

export interface ProductFilters {
  search?: string;
  categoryId?: string;
  featured?: "true" | "false";
  available?: "true" | "false";
}

export interface CreateProductPayload {
  nameAr: string;
  nameEn: string;
  descriptionAr?: string | null;
  descriptionEn?: string | null;
  price: number;
  image?: string | null;
  categoryId?: string | null;
  isAvailable?: boolean;
  isFeatured?: boolean;
  featuredType?: FeaturedType;
}

export type UpdateProductPayload = Partial<CreateProductPayload>;

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

// Prisma Decimal fields arrive over JSON as strings. Cast price to a JS number
// at the network boundary so the rest of the frontend always works with number.
function normalizeProduct(raw: ProductData): ProductData {
  return { ...raw, price: Number(raw.price) };
}

export const productsService = {
  getAll: async (filters: ProductFilters = {}): Promise<ProductData[]> => {
    const params: Record<string, string> = {};
    if (filters.search) params.search = filters.search;
    if (filters.categoryId) params.categoryId = filters.categoryId;
    if (filters.featured) params.featured = filters.featured;
    if (filters.available) params.available = filters.available;
    const res = await api.get<ApiResponse<ProductData[]>>("/products", { params });
    return res.data.data.map(normalizeProduct);
  },

  getOne: async (id: string): Promise<ProductData> => {
    const res = await api.get<ApiResponse<ProductData>>(`/products/${id}`);
    return normalizeProduct(res.data.data);
  },

  create: async (payload: CreateProductPayload): Promise<ProductData> => {
    const res = await api.post<ApiResponse<ProductData>>("/products", payload);
    return normalizeProduct(res.data.data);
  },

  update: async (id: string, payload: UpdateProductPayload): Promise<ProductData> => {
    const res = await api.put<ApiResponse<ProductData>>(`/products/${id}`, payload);
    return normalizeProduct(res.data.data);
  },

  remove: async (id: string): Promise<void> => {
    await api.delete(`/products/${id}`);
  },

  uploadImage: async (file: File): Promise<string> => {
    const form = new FormData();
    form.append("file", file);
    const res = await api.post<ApiResponse<{ url: string }>>("/upload/product", form, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data.data.url;
  },
};
