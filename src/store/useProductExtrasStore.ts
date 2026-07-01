import { create } from "zustand";
import {
  productExtrasService,
  type ExtraGroupData,
  type CreateExtraGroupPayload,
  type UpdateExtraGroupPayload,
  type CreateExtraPayload,
  type UpdateExtraPayload,
} from "@/services/productExtras.service";

interface ProductExtrasState {
  productId: string | null;
  groups: ExtraGroupData[];
  isLoading: boolean;
  isSavingGroup: boolean;
  isSavingExtra: boolean;
}

interface ProductExtrasActions {
  fetchGroups: (productId: string) => Promise<void>;
  createGroup: (payload: CreateExtraGroupPayload) => Promise<void>;
  updateGroup: (id: string, payload: UpdateExtraGroupPayload) => Promise<void>;
  deleteGroup: (id: string) => Promise<void>;
  fetchExtras: (groupId: string) => Promise<void>;
  createExtra: (groupId: string, payload: CreateExtraPayload) => Promise<void>;
  updateExtra: (id: string, groupId: string, payload: UpdateExtraPayload) => Promise<void>;
  deleteExtra: (id: string, groupId: string) => Promise<void>;
  reset: () => void;
}

export const useProductExtrasStore = create<ProductExtrasState & ProductExtrasActions>()(
  (set, get) => ({
    productId: null,
    groups: [],
    isLoading: false,
    isSavingGroup: false,
    isSavingExtra: false,

    fetchGroups: async (productId) => {
      set({ isLoading: true, productId });
      try {
        const groups = await productExtrasService.getGroups(productId);
        set({ groups });
      } finally {
        set({ isLoading: false });
      }
    },

    createGroup: async (payload) => {
      const { productId } = get();
      if (!productId) return;
      set({ isSavingGroup: true });
      try {
        await productExtrasService.createGroup(productId, payload);
        const groups = await productExtrasService.getGroups(productId);
        set({ groups });
      } finally {
        set({ isSavingGroup: false });
      }
    },

    updateGroup: async (id, payload) => {
      const { productId } = get();
      if (!productId) return;
      set({ isSavingGroup: true });
      try {
        await productExtrasService.updateGroup(id, payload);
        const groups = await productExtrasService.getGroups(productId);
        set({ groups });
      } finally {
        set({ isSavingGroup: false });
      }
    },

    deleteGroup: async (id) => {
      const { productId } = get();
      if (!productId) return;
      set({ isSavingGroup: true });
      try {
        await productExtrasService.deleteGroup(id);
        const groups = await productExtrasService.getGroups(productId);
        set({ groups });
      } finally {
        set({ isSavingGroup: false });
      }
    },

    fetchExtras: async (groupId) => {
      const extras = await productExtrasService.getExtras(groupId);
      set((state) => ({
        groups: state.groups.map((g) => (g.id === groupId ? { ...g, extras } : g)),
      }));
    },

    createExtra: async (groupId, payload) => {
      set({ isSavingExtra: true });
      try {
        await productExtrasService.createExtra(groupId, payload);
        await get().fetchExtras(groupId);
      } finally {
        set({ isSavingExtra: false });
      }
    },

    updateExtra: async (id, groupId, payload) => {
      set({ isSavingExtra: true });
      try {
        await productExtrasService.updateExtra(id, payload);
        await get().fetchExtras(groupId);
      } finally {
        set({ isSavingExtra: false });
      }
    },

    deleteExtra: async (id, groupId) => {
      set({ isSavingExtra: true });
      try {
        await productExtrasService.deleteExtra(id);
        await get().fetchExtras(groupId);
      } finally {
        set({ isSavingExtra: false });
      }
    },

    reset: () => set({ productId: null, groups: [], isLoading: false }),
  }),
);
