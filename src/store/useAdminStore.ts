import { create } from "zustand";
import {
  adminService,
  type AdminPagination,
  type AdminRestaurant,
  type AdminRestaurantDetail,
  type AdminRestaurantFilters,
  type AdminUser,
  type AdminUserStatus,
  type CreateAdminUserPayload,
  type CreateAdminUserResult,
  type CreateRestaurantPayload,
  type CreateRestaurantResult,
  type RestaurantAccountStatus,
  type ResetAdminUserPasswordResult,
  type UpdateAdminUserPayload,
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

const getUsersArray = (users: AdminUser[]): AdminUser[] =>
  Array.isArray(users) ? users : [];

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
  isSavingUser: boolean;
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
  createUser: (payload: CreateAdminUserPayload) => Promise<CreateAdminUserResult>;
  updateUser: (id: string, payload: UpdateAdminUserPayload) => Promise<void>;
  updateUserStatus: (id: string, status: AdminUserStatus) => Promise<void>;
  resetUserPassword: (id: string) => Promise<ResetAdminUserPasswordResult>;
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
  isSavingUser: false,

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

  createUser: async (payload) => {
    set({ isSavingUser: true });
    try {
      const result = await adminService.createUser(payload);
      set((state) => ({ users: [result.user, ...getUsersArray(state.users)] }));
      return result;
    } finally {
      set({ isSavingUser: false });
    }
  },

  updateUser: async (id, payload) => {
    set({ isSavingUser: true });
    try {
      const updated = await adminService.updateUser(id, payload);
      set((state) => ({
        users: getUsersArray(state.users).map((user) =>
          user.id === id ? updated : user,
        ),
      }));
    } finally {
      set({ isSavingUser: false });
    }
  },

  updateUserStatus: async (id, status) => {
    const previousUsers = getUsersArray(get().users);
    set((state) => ({
      users: getUsersArray(state.users).map((user) =>
        user.id === id ? { ...user, status } : user,
      ),
    }));
    try {
      const updated = await adminService.updateUserStatus(id, status);
      set((state) => ({
        users: getUsersArray(state.users).map((user) =>
          user.id === id ? updated : user,
        ),
      }));
    } catch (error) {
      set({ users: previousUsers });
      throw error;
    }
  },

  resetUserPassword: async (id) => adminService.resetUserPassword(id),
}));
