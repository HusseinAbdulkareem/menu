import { create } from "zustand";
import {
  restaurantSettingsService,
  type RestaurantData,
  type UpdateRestaurantPayload,
} from "@/services/restaurantSettings.service";

interface RestaurantSettingsState {
  restaurant: RestaurantData | null;
  isLoading: boolean;
  isSaving: boolean;
}

interface RestaurantSettingsActions {
  fetchRestaurant: () => Promise<void>;
  updateRestaurant: (payload: UpdateRestaurantPayload) => Promise<void>;
  uploadLogo: (file: File) => Promise<string>;
  uploadCover: (file: File) => Promise<string>;
}

export const useRestaurantSettingsStore = create<
  RestaurantSettingsState & RestaurantSettingsActions
>()((set) => ({
  restaurant: null,
  isLoading: false,
  isSaving: false,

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
