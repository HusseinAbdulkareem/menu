import { create } from "zustand";
import {
  productsService,
  type ProductData,
  type ProductFilters,
  type CreateProductPayload,
  type UpdateProductPayload,
} from "@/services/products.service";

interface ProductsState {
  products: ProductData[];
  isLoading: boolean;
  isSaving: boolean;
  filters: ProductFilters;
}

interface ProductsActions {
  fetchProducts: () => Promise<void>;
  setFilters: (filters: Partial<ProductFilters>) => void;
  createProduct: (payload: CreateProductPayload) => Promise<ProductData>;
  updateProduct: (id: string, payload: UpdateProductPayload) => Promise<ProductData>;
  deleteProduct: (id: string) => Promise<void>;
}

export const useProductsStore = create<ProductsState & ProductsActions>()((set, get) => ({
  products: [],
  isLoading: false,
  isSaving: false,
  filters: {},

  fetchProducts: async () => {
    set({ isLoading: true });
    try {
      const products = await productsService.getAll(get().filters);
      set({ products });
    } finally {
      set({ isLoading: false });
    }
  },

  setFilters: (newFilters) => {
    set((state) => ({ filters: { ...state.filters, ...newFilters } }));
    void get().fetchProducts();
  },

  createProduct: async (payload) => {
    set({ isSaving: true });
    try {
      const created = await productsService.create(payload);
      const products = await productsService.getAll(get().filters);
      set({ products });
      return created;
    } finally {
      set({ isSaving: false });
    }
  },

  updateProduct: async (id, payload) => {
    set({ isSaving: true });
    try {
      const updated = await productsService.update(id, payload);
      const products = await productsService.getAll(get().filters);
      set({ products });
      return updated;
    } finally {
      set({ isSaving: false });
    }
  },

  deleteProduct: async (id) => {
    set({ isSaving: true });
    try {
      await productsService.remove(id);
      set((state) => ({ products: state.products.filter((p) => p.id !== id) }));
    } finally {
      set({ isSaving: false });
    }
  },
}));
