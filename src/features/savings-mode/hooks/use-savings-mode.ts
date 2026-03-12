"use client";

import { useState, useEffect, useCallback } from "react";
import { savingsModeService } from "../services/savings-mode-service";
import {
  SavingsMode,
  SavingsModeStatus,
  UpdateSavingsModeData,
} from "../types/savings-mode.types";

interface UseSavingsModeReturn {
  savingsMode: SavingsMode | null;
  status: SavingsModeStatus | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  toggleSavingsMode: () => Promise<SavingsMode>;
  updateSettings: (data: UpdateSavingsModeData) => Promise<SavingsMode>;
}

export function useSavingsMode(): UseSavingsModeReturn {
  const [savingsMode, setSavingsMode] = useState<SavingsMode | null>(null);
  const [status, setStatus] = useState<SavingsModeStatus | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSavingsMode = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const [modeData, statusData] = await Promise.all([
        savingsModeService.getSavingsMode(),
        savingsModeService.getStatus(),
      ]);
      setSavingsMode(modeData);
      setStatus(statusData);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal memuat mode hemat");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSavingsMode();
  }, [fetchSavingsMode]);

  const toggleSavingsMode = async (): Promise<SavingsMode> => {
    const updated = await savingsModeService.toggle();
    await fetchSavingsMode();
    return updated;
  };

  const updateSettings = async (
    data: UpdateSavingsModeData
  ): Promise<SavingsMode> => {
    const updated = await savingsModeService.updateSettings(data);
    await fetchSavingsMode();
    return updated;
  };

  return {
    savingsMode,
    status,
    isLoading,
    error,
    refetch: fetchSavingsMode,
    toggleSavingsMode,
    updateSettings,
  };
}
