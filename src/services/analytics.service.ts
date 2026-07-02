import { api } from "./api";

export type DeviceType = "mobile" | "tablet" | "desktop" | "unknown";

export interface AnalyticsSummary {
  total: number;
  today: number;
  thisWeek: number;
  thisMonth: number;
}

export interface DailyVisits {
  date: string;
  views: number;
}

export interface DeviceBreakdown {
  deviceType: DeviceType;
  views: number;
}

export interface MenuVisitAnalytics {
  summary: AnalyticsSummary;
  daily: DailyVisits[];
  devices: DeviceBreakdown[];
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export const analyticsService = {
  getMenuVisits: async (days = 30): Promise<MenuVisitAnalytics> => {
    const res = await api.get<ApiResponse<MenuVisitAnalytics>>("/analytics/menu-visits", {
      params: { days },
    });
    return res.data.data;
  },
};
