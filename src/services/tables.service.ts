import { api } from "./api";

export interface TableData {
  id: string;
  restaurantId: string;
  name: string;
  qrCode: string;
  capacity: number | null;
  isActive: boolean;
  scanCount: number;
  slug: string;
  menuUrl: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTablePayload {
  name: string;
  capacity?: number;
}

export interface UpdateTablePayload {
  name?: string;
  capacity?: number;
  isActive?: boolean;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export const tablesService = {
  getAll: async (): Promise<TableData[]> => {
    const res = await api.get<ApiResponse<TableData[]>>("/tables");
    return res.data.data;
  },

  getOne: async (id: string): Promise<TableData> => {
    const res = await api.get<ApiResponse<TableData>>(`/tables/${id}`);
    return res.data.data;
  },

  create: async (payload: CreateTablePayload): Promise<TableData> => {
    const res = await api.post<ApiResponse<TableData>>("/tables", payload);
    return res.data.data;
  },

  update: async (id: string, payload: UpdateTablePayload): Promise<TableData> => {
    const res = await api.put<ApiResponse<TableData>>(`/tables/${id}`, payload);
    return res.data.data;
  },

  remove: async (id: string): Promise<void> => {
    await api.delete(`/tables/${id}`);
  },
};
