import { apiClient } from "@/lib/api";
import {
  SavingsMode,
  SavingsModeStatus,
  UpdateSavingsModeData,
} from "../types/savings-mode.types";

export const savingsModeService = {
  /**
   * Get current savings mode settings
   */
  getSavingsMode: async (): Promise<SavingsMode> => {
    return apiClient.get<SavingsMode>("/savings-mode");
  },

  /**
   * Get savings mode status with detailed info
   */
  getStatus: async (): Promise<SavingsModeStatus> => {
    return apiClient.get<SavingsModeStatus>("/savings-mode/status");
  },

  /**
   * Toggle savings mode on/off
   */
  toggle: async (): Promise<SavingsMode> => {
    return apiClient.post<SavingsMode>("/savings-mode/toggle");
  },

  /**
   * Update savings mode settings
   */
  updateSettings: async (data: UpdateSavingsModeData): Promise<SavingsMode> => {
    return apiClient.patch<SavingsMode>("/savings-mode", data);
  },
};
