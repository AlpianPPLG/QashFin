"use client";

import { useState, useEffect, useCallback } from "react";
import { analyticsService } from "../services/analytics-service";
import {
  AnalyticsSummary,
  CategoryBreakdown,
  TrendDataPoint,
  NonEssentialRecap,
  AnalyticsFilters,
} from "../types/analytics.types";

interface UseAnalyticsReturn {
  summary: AnalyticsSummary | null;
  categoryBreakdown: CategoryBreakdown[];
  trends: TrendDataPoint[];
  nonEssentialRecap: NonEssentialRecap | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export function useAnalytics(
  filters: AnalyticsFilters = {}
): UseAnalyticsReturn {
  const [summary, setSummary] = useState<AnalyticsSummary | null>(null);
  const [categoryBreakdown, setCategoryBreakdown] = useState<
    CategoryBreakdown[]
  >([]);
  const [trends, setTrends] = useState<TrendDataPoint[]>([]);
  const [nonEssentialRecap, setNonEssentialRecap] =
    useState<NonEssentialRecap | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAnalytics = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const [summaryData, breakdownData, trendsData, recapData] =
        await Promise.all([
          analyticsService.getSummary(filters),
          analyticsService.getCategoryBreakdown(filters),
          analyticsService.getTrends(filters),
          analyticsService.getNonEssentialRecap(filters),
        ]);

      setSummary(summaryData);
      setCategoryBreakdown(breakdownData);
      setTrends(trendsData);
      setNonEssentialRecap(recapData);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal memuat analitik");
    } finally {
      setIsLoading(false);
    }
  }, [JSON.stringify(filters)]);

  useEffect(() => {
    fetchAnalytics();
  }, [fetchAnalytics]);

  return {
    summary,
    categoryBreakdown,
    trends,
    nonEssentialRecap,
    isLoading,
    error,
    refetch: fetchAnalytics,
  };
}
