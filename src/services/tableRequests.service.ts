import { api } from "./api";

export type TableRequestType = "waiter" | "water" | "bill" | "help";
export type TableRequestStatus = "pending" | "in_progress" | "completed";

export interface TableRequest {
  id: string;
  restaurantId: string;
  tableId: string;
  tableCode: string;
  type: TableRequestType;
  status: TableRequestStatus;
  createdAt: string;
  updatedAt: string;
}

export interface TableRequestFilters {
  status?: TableRequestStatus;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export const tableRequestsService = {
  getTableRequests: async (
    params: TableRequestFilters = {},
  ): Promise<TableRequest[]> => {
    const query: Record<string, string> = {};
    if (params.status) query.status = params.status;
    const res = await api.get<ApiResponse<TableRequest[]>>("/table-requests", {
      params: query,
    });
    return res.data.data;
  },

  updateTableRequestStatus: async (
    id: string,
    status: TableRequestStatus,
  ): Promise<TableRequest> => {
    const res = await api.patch<ApiResponse<TableRequest>>(
      `/table-requests/${id}`,
      { status },
    );
    return res.data.data;
  },
};
