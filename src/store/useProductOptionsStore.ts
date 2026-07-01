import { create } from "zustand";
import {
  productOptionsService,
  type OptionGroupData,
  type CreateOptionGroupPayload,
  type UpdateOptionGroupPayload,
  type CreateOptionValuePayload,
  type UpdateOptionValuePayload,
} from "@/services/productOptions.service";

interface ProductOptionsState {
  productId: string | null;
  groups: OptionGroupData[];
  isLoading: boolean;
  isSavingGroup: boolean;
  isSavingValue: boolean;
}

interface ProductOptionsActions {
  fetchGroups: (productId: string) => Promise<void>;
  createGroup: (payload: CreateOptionGroupPayload) => Promise<void>;
  updateGroup: (id: string, payload: UpdateOptionGroupPayload) => Promise<void>;
  deleteGroup: (id: string) => Promise<void>;
  fetchValues: (groupId: string) => Promise<void>;
  createValue: (groupId: string, payload: CreateOptionValuePayload) => Promise<void>;
  updateValue: (id: string, groupId: string, payload: UpdateOptionValuePayload) => Promise<void>;
  deleteValue: (id: string, groupId: string) => Promise<void>;
  reset: () => void;
}

export const useProductOptionsStore = create<ProductOptionsState & ProductOptionsActions>()(
  (set, get) => ({
    productId: null,
    groups: [],
    isLoading: false,
    isSavingGroup: false,
    isSavingValue: false,

    fetchGroups: async (productId) => {
      set({ isLoading: true, productId });
      try {
        const groups = await productOptionsService.getGroups(productId);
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
        await productOptionsService.createGroup(productId, payload);
        const groups = await productOptionsService.getGroups(productId);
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
        await productOptionsService.updateGroup(id, payload);
        const groups = await productOptionsService.getGroups(productId);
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
        await productOptionsService.deleteGroup(id);
        const groups = await productOptionsService.getGroups(productId);
        set({ groups });
      } finally {
        set({ isSavingGroup: false });
      }
    },

    fetchValues: async (groupId) => {
      const values = await productOptionsService.getValues(groupId);
      set((state) => ({
        groups: state.groups.map((g) => (g.id === groupId ? { ...g, values } : g)),
      }));
    },

    createValue: async (groupId, payload) => {
      set({ isSavingValue: true });
      try {
        await productOptionsService.createValue(groupId, payload);
        await get().fetchValues(groupId);
      } finally {
        set({ isSavingValue: false });
      }
    },

    updateValue: async (id, groupId, payload) => {
      set({ isSavingValue: true });
      try {
        await productOptionsService.updateValue(id, payload);
        await get().fetchValues(groupId);
      } finally {
        set({ isSavingValue: false });
      }
    },

    deleteValue: async (id, groupId) => {
      set({ isSavingValue: true });
      try {
        await productOptionsService.deleteValue(id);
        await get().fetchValues(groupId);
      } finally {
        set({ isSavingValue: false });
      }
    },

    reset: () => set({ productId: null, groups: [], isLoading: false }),
  }),
);
