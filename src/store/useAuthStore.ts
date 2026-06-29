import { create } from "zustand";
import { authService, type AuthRestaurant, type AuthUser } from "@/services/auth.service";
import { TOKEN_KEY } from "@/services/api";

interface AuthState {
  user: AuthUser | null;
  restaurant: AuthRestaurant | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

interface AuthActions {
  login: (email: string, password: string) => Promise<void>;
  register: (
    fullName: string,
    email: string,
    password: string,
    restaurantName: string,
  ) => Promise<void>;
  logout: () => void;
  restoreSession: () => Promise<void>;
}

// Read synchronously at module init — before any render — so ProtectedRoute
// starts in loading state when a token exists and avoids a premature redirect.
const hasStoredToken = Boolean(localStorage.getItem(TOKEN_KEY));

export const useAuthStore = create<AuthState & AuthActions>()((set) => ({
  user: null,
  restaurant: null,
  token: null,
  isAuthenticated: false,
  isLoading: hasStoredToken,

  login: async (email, password) => {
    const data = await authService.login(email, password);
    localStorage.setItem(TOKEN_KEY, data.token);
    set({
      user: data.user,
      restaurant: data.restaurant,
      token: data.token,
      isAuthenticated: true,
    });
  },

  register: async (fullName, email, password, restaurantName) => {
    const data = await authService.register(fullName, email, password, restaurantName);
    localStorage.setItem(TOKEN_KEY, data.token);
    set({
      user: data.user,
      restaurant: data.restaurant,
      token: data.token,
      isAuthenticated: true,
    });
  },

  logout: () => {
    localStorage.removeItem(TOKEN_KEY);
    set({
      user: null,
      restaurant: null,
      token: null,
      isAuthenticated: false,
    });
  },

  restoreSession: async () => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      set({ isLoading: false });
      return;
    }
    set({ isLoading: true });
    try {
      const data = await authService.me();
      set({
        user: data.user,
        restaurant: data.restaurant,
        token,
        isAuthenticated: true,
      });
    } catch {
      localStorage.removeItem(TOKEN_KEY);
      set({ user: null, restaurant: null, token: null, isAuthenticated: false });
    } finally {
      set({ isLoading: false });
    }
  },
}));
