"use client";

import { useState, useEffect, useCallback } from "react";
import { budgetService } from "../services/budget-service";
import {
  Budget,
  CreateBudgetData,
  UpdateBudgetData,
  BudgetSummary,
} from "../types/budget.types";

interface UseBudgetsReturn {
  budgets: Budget[];
  summary: BudgetSummary | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  createBudget: (data: CreateBudgetData) => Promise<Budget>;
  updateBudget: (id: string, data: UpdateBudgetData) => Promise<Budget>;
  deleteBudget: (id: string) => Promise<void>;
}

export function useBudgets(period?: string): UseBudgetsReturn {
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [summary, setSummary] = useState<BudgetSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBudgets = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const [budgetsData, summaryData] = await Promise.all([
        budgetService.getBudgets(period),
        budgetService.getSummary(period),
      ]);
      setBudgets(budgetsData);
      setSummary(summaryData);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal memuat budget");
    } finally {
      setIsLoading(false);
    }
  }, [period]);

  useEffect(() => {
    fetchBudgets();
  }, [fetchBudgets]);

  const createBudget = async (data: CreateBudgetData): Promise<Budget> => {
    const newBudget = await budgetService.createBudget(data);
    await fetchBudgets();
    return newBudget;
  };

  const updateBudget = async (
    id: string,
    data: UpdateBudgetData
  ): Promise<Budget> => {
    const updated = await budgetService.updateBudget(id, data);
    await fetchBudgets();
    return updated;
  };

  const deleteBudget = async (id: string): Promise<void> => {
    await budgetService.deleteBudget(id);
    await fetchBudgets();
  };

  return {
    budgets,
    summary,
    isLoading,
    error,
    refetch: fetchBudgets,
    createBudget,
    updateBudget,
    deleteBudget,
  };
}
