import { api } from "./api";

export interface ExtraData {
  id: string;
  groupId: string;
  nameAr: string;
  nameEn: string;
  price: number;
  sortOrder: number;
  isAvailable: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ExtraGroupData {
  id: string;
  productId: string;
  nameAr: string;
  nameEn: string;
  isRequired: boolean;
  minSelections: number;
  maxSelections: number;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
  extras: ExtraData[];
}

export interface CreateExtraGroupPayload {
  nameAr: string;
  nameEn: string;
  isRequired?: boolean;
  minSelections?: number;
  maxSelections?: number;
  sortOrder?: number;
}

export type UpdateExtraGroupPayload = Partial<CreateExtraGroupPayload>;

export interface CreateExtraPayload {
  nameAr: string;
  nameEn: string;
  price?: number;
  sortOrder?: number;
  isAvailable?: boolean;
}

export type UpdateExtraPayload = Partial<CreateExtraPayload>;

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

// Prisma Decimal fields arrive over JSON as strings. Cast to a JS number
// at the network boundary so the rest of the frontend always works with number.
function normalizeExtra(raw: ExtraData): ExtraData {
  return { ...raw, price: Number(raw.price) };
}

function normalizeGroup(raw: ExtraGroupData): ExtraGroupData {
  return { ...raw, extras: raw.extras.map(normalizeExtra) };
}

export const productExtrasService = {
  getGroups: async (productId: string): Promise<ExtraGroupData[]> => {
    const res = await api.get<ApiResponse<ExtraGroupData[]>>(
      `/products/${productId}/extra-groups`,
    );
    return res.data.data.map(normalizeGroup);
  },

  createGroup: async (
    productId: string,
    payload: CreateExtraGroupPayload,
  ): Promise<ExtraGroupData> => {
    const res = await api.post<ApiResponse<ExtraGroupData>>(
      `/products/${productId}/extra-groups`,
      payload,
    );
    return normalizeGroup({ ...res.data.data, extras: res.data.data.extras ?? [] });
  },

  updateGroup: async (id: string, payload: UpdateExtraGroupPayload): Promise<ExtraGroupData> => {
    const res = await api.put<ApiResponse<ExtraGroupData>>(`/extra-groups/${id}`, payload);
    return normalizeGroup({ ...res.data.data, extras: res.data.data.extras ?? [] });
  },

  deleteGroup: async (id: string): Promise<void> => {
    await api.delete(`/extra-groups/${id}`);
  },

  getExtras: async (groupId: string): Promise<ExtraData[]> => {
    const res = await api.get<ApiResponse<ExtraData[]>>(`/extra-groups/${groupId}/extras`);
    return res.data.data.map(normalizeExtra);
  },

  createExtra: async (groupId: string, payload: CreateExtraPayload): Promise<ExtraData> => {
    const res = await api.post<ApiResponse<ExtraData>>(
      `/extra-groups/${groupId}/extras`,
      payload,
    );
    return normalizeExtra(res.data.data);
  },

  updateExtra: async (id: string, payload: UpdateExtraPayload): Promise<ExtraData> => {
    const res = await api.put<ApiResponse<ExtraData>>(`/extras/${id}`, payload);
    return normalizeExtra(res.data.data);
  },

  deleteExtra: async (id: string): Promise<void> => {
    await api.delete(`/extras/${id}`);
  },
};
