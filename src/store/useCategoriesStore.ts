import { create } from "zustand";
import {
  categoriesService,
  type CategoryData,
  type CreateCategoryPayload,
  type UpdateCategoryPayload,
} from "@/services/categories.service";

interface CategoriesState {
  categories: CategoryData[];
  isLoading: boolean;
  isSaving: boolean;
}

interface CategoriesActions {
  fetchCategories: () => Promise<void>;
  createCategory: (payload: CreateCategoryPayload) => Promise<void>;
  updateCategory: (id: string, payload: UpdateCategoryPayload) => Promise<void>;
  deleteCategory: (id: string) => Promise<void>;
}

export const useCategoriesStore = create<CategoriesState & CategoriesActions>()((set) => ({
  categories: [],
  isLoading: false,
  isSaving: false,

  fetchCategories: async () => {
    set({ isLoading: true });
    try {
      const categories = await categoriesService.getAll();
      set({ categories });
    } finally {
      set({ isLoading: false });
    }
  },

  createCategory: async (payload) => {
    set({ isSaving: true });
    try {
      const created = await categoriesService.create(payload);
      set((state) => ({ categories: [...state.categories, created] }));
    } finally {
      set({ isSaving: false });
    }
  },

  updateCategory: async (id, payload) => {
    set({ isSaving: true });
    try {
      const updated = await categoriesService.update(id, payload);
      set((state) => ({
        categories: state.categories.map((c) => (c.id === id ? updated : c)),
      }));
    } finally {
      set({ isSaving: false });
    }
  },

  deleteCategory: async (id) => {
    set({ isSaving: true });
    try {
      await categoriesService.remove(id);
      set((state) => ({
        categories: state.categories.filter((c) => c.id !== id),
      }));
    } finally {
      set({ isSaving: false });
    }
  },
}));
