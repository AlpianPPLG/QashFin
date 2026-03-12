import { apiClient } from "@/lib/api";
import {
  AnalyticsSummary,
  CategoryBreakdown,
  TrendDataPoint,
  NonEssentialRecap,
  AnalyticsFilters,
} from "../types/analytics.types";

function buildQueryString(filters: AnalyticsFilters): string {
  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.append(key, String(value));
    }
  });

  const queryString = params.toString();
  return queryString ? `?${queryString}` : "";
}

export const analyticsService = {
  /**
   * Get analytics summary
   */
  getSummary: async (
    filters: AnalyticsFilters = {}
  ): Promise<AnalyticsSummary> => {
    const query = buildQueryString(filters);
    return apiClient.get<AnalyticsSummary>(`/analytics/summary${query}`);
  },

  /**
   * Get expense breakdown by category
   */
  getCategoryBreakdown: async (
    filters: AnalyticsFilters = {}
  ): Promise<CategoryBreakdown[]> => {
    const query = buildQueryString(filters);
    return apiClient.get<CategoryBreakdown[]>(`/analytics/breakdown${query}`);
  },

  /**
   * Get income/expense trends over time
   */
  getTrends: async (
    filters: AnalyticsFilters = {}
  ): Promise<TrendDataPoint[]> => {
    const query = buildQueryString(filters);
    return apiClient.get<TrendDataPoint[]>(`/analytics/trends${query}`);
  },

  /**
   * Get non-essential spending recap
   */
  getNonEssentialRecap: async (
    filters: AnalyticsFilters = {}
  ): Promise<NonEssentialRecap> => {
    const query = buildQueryString(filters);
    return apiClient.get<NonEssentialRecap>(`/analytics/non-essential${query}`);
  },
};
