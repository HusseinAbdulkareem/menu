import { create } from "zustand";
import {
  tablesService,
  type TableData,
  type CreateTablePayload,
  type UpdateTablePayload,
} from "@/services/tables.service";

interface TablesState {
  tables: TableData[];
  isLoading: boolean;
  isSaving: boolean;
}

interface TablesActions {
  fetchTables: () => Promise<void>;
  createTable: (payload: CreateTablePayload) => Promise<void>;
  updateTable: (id: string, payload: UpdateTablePayload) => Promise<void>;
  deleteTable: (id: string) => Promise<void>;
}

export const useTablesStore = create<TablesState & TablesActions>()((set) => ({
  tables: [],
  isLoading: false,
  isSaving: false,

  fetchTables: async () => {
    set({ isLoading: true });
    try {
      const tables = await tablesService.getAll();
      set({ tables });
    } finally {
      set({ isLoading: false });
    }
  },

  createTable: async (payload) => {
    set({ isSaving: true });
    try {
      const created = await tablesService.create(payload);
      set((state) => ({ tables: [created, ...state.tables] }));
    } finally {
      set({ isSaving: false });
    }
  },

  updateTable: async (id, payload) => {
    set({ isSaving: true });
    try {
      const updated = await tablesService.update(id, payload);
      set((state) => ({
        tables: state.tables.map((t) => (t.id === id ? updated : t)),
      }));
    } finally {
      set({ isSaving: false });
    }
  },

  deleteTable: async (id) => {
    set({ isSaving: true });
    try {
      await tablesService.remove(id);
      set((state) => ({ tables: state.tables.filter((t) => t.id !== id) }));
    } finally {
      set({ isSaving: false });
    }
  },
}));
