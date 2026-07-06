import { create } from "zustand";
import {
  restaurantSettingsService,
  type RestaurantData,
  type RestaurantStatus,
  type UpdateRestaurantPayload,
} from "@/services/restaurantSettings.service";
import type { MenuTheme } from "@/data/menuThemeMap";

interface RestaurantSettingsState {
  restaurant: RestaurantData | null;
  status: RestaurantStatus | null;
  isLoading: boolean;
  isSaving: boolean;
  isLoadingStatus: boolean;
}

interface RestaurantSettingsActions {
  fetchRestaurant: () => Promise<void>;
  updateRestaurant: (payload: UpdateRestaurantPayload) => Promise<void>;
  updateTheme: (menuTheme: MenuTheme) => Promise<void>;
  fetchStatus: () => Promise<void>;
  uploadLogo: (file: File) => Promise<string>;
  uploadCover: (file: File) => Promise<string>;
}

export const useRestaurantSettingsStore = create<
  RestaurantSettingsState & RestaurantSettingsActions
>()((set, get) => ({
  restaurant: null,
  status: null,
  isLoading: false,
  isSaving: false,
  isLoadingStatus: false,

  fetchRestaurant: async () => {
    set({ isLoading: true });
    try {
      const restaurant = await restaurantSettingsService.get();
      set({ restaurant });
    } finally {
      set({ isLoading: false });
    }
  },

  updateRestaurant: async (payload) => {
    set({ isSaving: true });
    try {
      const restaurant = await restaurantSettingsService.update(payload);
      set({ restaurant });
    } finally {
      set({ isSaving: false });
    }
  },

  updateTheme: async (menuTheme) => {
    set({ isSaving: true });
    try {
      const restaurant = await restaurantSettingsService.updateTheme(menuTheme);
      set({ restaurant });
    } finally {
      set({ isSaving: false });
    }
  },

  fetchStatus: async () => {
    const slug = get().restaurant?.slug;
    if (!slug) return;
    set({ isLoadingStatus: true });
    try {
      const status = await restaurantSettingsService.getStatus(slug);
      set({ status });
    } finally {
      set({ isLoadingStatus: false });
    }
  },

  uploadLogo: async (file) => {
    const url = await restaurantSettingsService.uploadLogo(file);
    set((state) => ({
      restaurant: state.restaurant ? { ...state.restaurant, logo: url } : null,
    }));
    return url;
  },

  uploadCover: async (file) => {
    const url = await restaurantSettingsService.uploadCover(file);
    set((state) => ({
      restaurant: state.restaurant ? { ...state.restaurant, coverImage: url } : null,
    }));
    return url;
  },
}));
