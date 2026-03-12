import { apiClient } from "@/lib/api";
import {
  Budget,
  CreateBudgetData,
  UpdateBudgetData,
  BudgetSummary,
} from "../types/budget.types";

export const budgetService = {
  /**
   * Get list of budgets for a period
   */
  getBudgets: async (period?: string): Promise<Budget[]> => {
    const endpoint = period ? `/budgets?period=${period}` : "/budgets";
    return apiClient.get<Budget[]>(endpoint);
  },

  /**
   * Get single budget by ID
   */
  getBudget: async (id: string): Promise<Budget> => {
    return apiClient.get<Budget>(`/budgets/${id}`);
  },

  /**
   * Create new budget
   */
  createBudget: async (data: CreateBudgetData): Promise<Budget> => {
    return apiClient.post<Budget>("/budgets", data);
  },

  /**
   * Update existing budget
   */
  updateBudget: async (id: string, data: UpdateBudgetData): Promise<Budget> => {
    return apiClient.put<Budget>(`/budgets/${id}`, data);
  },

  /**
   * Delete budget
   */
  deleteBudget: async (id: string): Promise<void> => {
    return apiClient.delete(`/budgets/${id}`);
  },

  /**
   * Get budget summary
   */
  getSummary: async (period?: string): Promise<BudgetSummary> => {
    const endpoint = period
      ? `/budgets/summary?period=${period}`
      : "/budgets/summary";
    return apiClient.get<BudgetSummary>(endpoint);
  },
};
