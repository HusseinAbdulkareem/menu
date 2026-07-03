import { create } from "zustand";
import {
  tableRequestsService,
  type TableRequest,
  type TableRequestFilters,
} from "@/services/tableRequests.service";

const SOUND_MUTED_KEY = "menuflow_requests_muted";

function getStoredMuted(): boolean {
  try {
    return localStorage.getItem(SOUND_MUTED_KEY) === "true";
  } catch {
    return false;
  }
}

interface TableRequestsState {
  requests: TableRequest[];
  isLoading: boolean;
  isUpdating: boolean;
  unreadCount: number;
  isSoundMuted: boolean;
  socketConnected: boolean;
}

interface TableRequestsActions {
  fetchRequests: (filters?: TableRequestFilters) => Promise<void>;
  markInProgress: (id: string) => Promise<void>;
  markCompleted: (id: string) => Promise<void>;
  addRealtimeRequest: (request: TableRequest) => void;
  updateRealtimeRequest: (request: TableRequest) => void;
  toggleSound: () => void;
  resetUnreadCount: () => void;
}

export const useTableRequestsStore = create<
  TableRequestsState & TableRequestsActions
>()((set) => ({
  requests: [],
  isLoading: false,
  isUpdating: false,
  unreadCount: 0,
  isSoundMuted: getStoredMuted(),
  socketConnected: false,

  fetchRequests: async (filters) => {
    set({ isLoading: true });
    try {
      const requests = await tableRequestsService.getTableRequests(filters);
      set({ requests });
    } finally {
      set({ isLoading: false });
    }
  },

  markInProgress: async (id) => {
    set({ isUpdating: true });
    try {
      const updated = await tableRequestsService.updateTableRequestStatus(
        id,
        "in_progress",
      );
      set((state) => ({
        requests: state.requests.map((r) => (r.id === id ? updated : r)),
      }));
    } finally {
      set({ isUpdating: false });
    }
  },

  markCompleted: async (id) => {
    set({ isUpdating: true });
    try {
      const updated = await tableRequestsService.updateTableRequestStatus(
        id,
        "completed",
      );
      set((state) => ({
        requests: state.requests.map((r) => (r.id === id ? updated : r)),
      }));
    } finally {
      set({ isUpdating: false });
    }
  },

  addRealtimeRequest: (request) => {
    set((state) => ({
      requests: [request, ...state.requests],
      unreadCount: state.unreadCount + 1,
    }));
  },

  updateRealtimeRequest: (request) => {
    set((state) => ({
      requests: state.requests.map((r) => (r.id === request.id ? request : r)),
    }));
  },

  toggleSound: () => {
    set((state) => {
      const next = !state.isSoundMuted;
      try {
        localStorage.setItem(SOUND_MUTED_KEY, String(next));
      } catch {
        // Ignore storage errors (private browsing, quota, etc).
      }
      return { isSoundMuted: next };
    });
  },

  resetUnreadCount: () => set({ unreadCount: 0 }),
}));
