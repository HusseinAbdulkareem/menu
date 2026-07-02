import { create } from "zustand";
import {
  analyticsService,
  type AnalyticsSummary,
  type DailyVisits,
  type DeviceBreakdown,
} from "@/services/analytics.service";

interface AnalyticsState {
  summary: AnalyticsSummary | null;
  daily: DailyVisits[];
  devices: DeviceBreakdown[];
  days: number;
  isLoading: boolean;
}

interface AnalyticsActions {
  fetchMenuVisits: (days?: number) => Promise<void>;
}

export const useAnalyticsStore = create<AnalyticsState & AnalyticsActions>()((set) => ({
  summary: null,
  daily: [],
  devices: [],
  days: 30,
  isLoading: false,

  fetchMenuVisits: async (days = 30) => {
    set({ isLoading: true, days });
    try {
      const { summary, daily, devices } = await analyticsService.getMenuVisits(days);
      set({ summary, daily, devices });
    } finally {
      set({ isLoading: false });
    }
  },
}));
