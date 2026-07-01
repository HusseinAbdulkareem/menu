import { api } from "./api";

export type SelectionType = "single" | "multiple";

export interface OptionValueData {
  id: string;
  groupId: string;
  nameAr: string;
  nameEn: string;
  priceAdjustment: number;
  sortOrder: number;
  isAvailable: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface OptionGroupData {
  id: string;
  productId: string;
  nameAr: string;
  nameEn: string;
  selectionType: SelectionType;
  isRequired: boolean;
  minSelections: number;
  maxSelections: number;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
  values: OptionValueData[];
}

export interface CreateOptionGroupPayload {
  nameAr: string;
  nameEn: string;
  selectionType?: SelectionType;
  isRequired?: boolean;
  minSelections?: number;
  maxSelections?: number;
  sortOrder?: number;
}

export type UpdateOptionGroupPayload = Partial<CreateOptionGroupPayload>;

export interface CreateOptionValuePayload {
  nameAr: string;
  nameEn: string;
  priceAdjustment?: number;
  sortOrder?: number;
  isAvailable?: boolean;
}

export type UpdateOptionValuePayload = Partial<CreateOptionValuePayload>;

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

// Prisma Decimal fields arrive over JSON as strings. Cast to a JS number
// at the network boundary so the rest of the frontend always works with number.
function normalizeValue(raw: OptionValueData): OptionValueData {
  return { ...raw, priceAdjustment: Number(raw.priceAdjustment) };
}

function normalizeGroup(raw: OptionGroupData): OptionGroupData {
  return { ...raw, values: raw.values.map(normalizeValue) };
}

export const productOptionsService = {
  getGroups: async (productId: string): Promise<OptionGroupData[]> => {
    const res = await api.get<ApiResponse<OptionGroupData[]>>(
      `/products/${productId}/option-groups`,
    );
    return res.data.data.map(normalizeGroup);
  },

  createGroup: async (
    productId: string,
    payload: CreateOptionGroupPayload,
  ): Promise<OptionGroupData> => {
    const res = await api.post<ApiResponse<OptionGroupData>>(
      `/products/${productId}/option-groups`,
      payload,
    );
    return normalizeGroup({ ...res.data.data, values: res.data.data.values ?? [] });
  },

  updateGroup: async (
    id: string,
    payload: UpdateOptionGroupPayload,
  ): Promise<OptionGroupData> => {
    const res = await api.put<ApiResponse<OptionGroupData>>(`/option-groups/${id}`, payload);
    return normalizeGroup({ ...res.data.data, values: res.data.data.values ?? [] });
  },

  deleteGroup: async (id: string): Promise<void> => {
    await api.delete(`/option-groups/${id}`);
  },

  getValues: async (groupId: string): Promise<OptionValueData[]> => {
    const res = await api.get<ApiResponse<OptionValueData[]>>(
      `/option-groups/${groupId}/option-values`,
    );
    return res.data.data.map(normalizeValue);
  },

  createValue: async (
    groupId: string,
    payload: CreateOptionValuePayload,
  ): Promise<OptionValueData> => {
    const res = await api.post<ApiResponse<OptionValueData>>(
      `/option-groups/${groupId}/option-values`,
      payload,
    );
    return normalizeValue(res.data.data);
  },

  updateValue: async (
    id: string,
    payload: UpdateOptionValuePayload,
  ): Promise<OptionValueData> => {
    const res = await api.put<ApiResponse<OptionValueData>>(`/option-values/${id}`, payload);
    return normalizeValue(res.data.data);
  },

  deleteValue: async (id: string): Promise<void> => {
    await api.delete(`/option-values/${id}`);
  },
};
