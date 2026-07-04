import { create } from "zustand";
import {
  adminService,
  type AdminPagination,
  type AdminRestaurant,
  type AdminRestaurantDetail,
  type AdminRestaurantFilters,
  type AdminUser,
  type CreateRestaurantPayload,
  type CreateRestaurantResult,
  type RestaurantAccountStatus,
  type UpdateRestaurantAdminPayload,
} from "@/services/admin.service";

interface RestaurantsFiltersState {
  search?: string;
  status?: RestaurantAccountStatus;
}

const DEFAULT_PAGINATION: AdminPagination = {
  page: 1,
  limit: 10,
  total: 0,
  totalPages: 0,
};

interface AdminState {
  restaurants: AdminRestaurant[];
  restaurantsPagination: AdminPagination;
  restaurantsFilters: RestaurantsFiltersState;
  isLoadingRestaurants: boolean;
  isSavingRestaurant: boolean;

  selectedRestaurant: AdminRestaurantDetail | null;
  isLoadingRestaurantDetail: boolean;

  users: AdminUser[];
  isLoadingUsers: boolean;
}

interface AdminActions {
  fetchRestaurants: (filters?: AdminRestaurantFilters) => Promise<void>;
  setRestaurantsFilters: (filters: Partial<RestaurantsFiltersState>) => void;
  setRestaurantsPage: (page: number) => void;
  fetchRestaurant: (id: string) => Promise<void>;
  createRestaurant: (
    payload: CreateRestaurantPayload,
  ) => Promise<CreateRestaurantResult>;
  updateRestaurant: (
    id: string,
    payload: UpdateRestaurantAdminPayload,
  ) => Promise<void>;
  suspendRestaurant: (id: string) => Promise<void>;
  reactivateRestaurant: (id: string) => Promise<void>;
  fetchUsers: () => Promise<void>;
}

export const useAdminStore = create<AdminState & AdminActions>()((set, get) => ({
  restaurants: [],
  restaurantsPagination: DEFAULT_PAGINATION,
  restaurantsFilters: {},
  isLoadingRestaurants: false,
  isSavingRestaurant: false,

  selectedRestaurant: null,
  isLoadingRestaurantDetail: false,

  users: [],
  isLoadingUsers: false,

  fetchRestaurants: async (filters) => {
    const mergedFilters = { ...get().restaurantsFilters, ...filters };
    const page = filters?.page ?? get().restaurantsPagination.page;
    const limit = filters?.limit ?? get().restaurantsPagination.limit;

    set({ isLoadingRestaurants: true, restaurantsFilters: mergedFilters });
    try {
      const { restaurants, pagination } = await adminService.getRestaurants({
        ...mergedFilters,
        page,
        limit,
      });
      set({ restaurants, restaurantsPagination: pagination });
    } finally {
      set({ isLoadingRestaurants: false });
    }
  },

  setRestaurantsFilters: (filters) => {
    set((state) => ({
      restaurantsFilters: { ...state.restaurantsFilters, ...filters },
    }));
    void get().fetchRestaurants({ ...get().restaurantsFilters, page: 1 });
  },

  setRestaurantsPage: (page) => {
    void get().fetchRestaurants({ ...get().restaurantsFilters, page });
  },

  fetchRestaurant: async (id) => {
    set({ isLoadingRestaurantDetail: true });
    try {
      const restaurant = await adminService.getRestaurant(id);
      set({ selectedRestaurant: restaurant });
    } finally {
      set({ isLoadingRestaurantDetail: false });
    }
  },

  createRestaurant: async (payload) => {
    set({ isSavingRestaurant: true });
    try {
      const result = await adminService.createRestaurant(payload);
      set((state) => ({ restaurants: [result.restaurant, ...state.restaurants] }));
      return result;
    } finally {
      set({ isSavingRestaurant: false });
    }
  },

  updateRestaurant: async (id, payload) => {
    set({ isSavingRestaurant: true });
    try {
      const updated = await adminService.updateRestaurant(id, payload);
      set((state) => ({
        restaurants: state.restaurants.map((r) => (r.id === id ? updated : r)),
        selectedRestaurant:
          state.selectedRestaurant?.id === id
            ? { ...state.selectedRestaurant, ...updated }
            : state.selectedRestaurant,
      }));
    } finally {
      set({ isSavingRestaurant: false });
    }
  },

  suspendRestaurant: async (id) => {
    set({ isSavingRestaurant: true });
    try {
      const result = await adminService.suspendRestaurant(id);
      set((state) => ({
        restaurants: state.restaurants.map((r) =>
          r.id === id ? { ...r, status: result.status } : r,
        ),
        selectedRestaurant:
          state.selectedRestaurant?.id === id
            ? { ...state.selectedRestaurant, status: result.status }
            : state.selectedRestaurant,
      }));
    } finally {
      set({ isSavingRestaurant: false });
    }
  },

  reactivateRestaurant: async (id) => {
    await get().updateRestaurant(id, { status: "active" });
  },

  fetchUsers: async () => {
    set({ isLoadingUsers: true });
    try {
      const users = await adminService.getUsers();
      set({ users });
    } finally {
      set({ isLoadingUsers: false });
    }
  },
}));
