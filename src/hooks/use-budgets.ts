"use client";

import { useState, useCallback } from "react";
import { useAuth } from "@/contexts/auth-context";
import type { Budget, CreateBudgetInput, UpdateBudgetInput } from "@/types";

interface UseBudgetsOptions {
  period?: string;
}

export function useBudgets(options: UseBudgetsOptions = {}) {
  const { accessToken } = useAuth();
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchBudgets = useCallback(async () => {
    if (!accessToken) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const params = new URLSearchParams();
      if (options.period) params.append("period", options.period);
      
      const url = `/api/budgets${params.toString() ? `?${params.toString()}` : ""}`;
      
      const res = await fetch(url, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || "Gagal mengambil data budget");
      }
      
      setBudgets(data.data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  }, [accessToken, options.period]);

  const createBudget = useCallback(async (input: CreateBudgetInput) => {
    if (!accessToken) throw new Error("Unauthorized");
    
    const res = await fetch("/api/budgets", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(input),
    });
    
    const data = await res.json();
    
    if (!res.ok) {
      throw new Error(data.error || "Gagal membuat budget");
    }
    
    // Refresh list
    await fetchBudgets();
    
    return data.data;
  }, [accessToken, fetchBudgets]);

  const updateBudget = useCallback(async (id: string, input: UpdateBudgetInput) => {
    if (!accessToken) throw new Error("Unauthorized");
    
    const res = await fetch(`/api/budgets/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(input),
    });
    
    const data = await res.json();
    
    if (!res.ok) {
      throw new Error(data.error || "Gagal mengubah budget");
    }
    
    // Refresh list
    await fetchBudgets();
    
    return data.data;
  }, [accessToken, fetchBudgets]);

  const deleteBudget = useCallback(async (id: string) => {
    if (!accessToken) throw new Error("Unauthorized");
    
    const res = await fetch(`/api/budgets/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
    
    const data = await res.json();
    
    if (!res.ok) {
      throw new Error(data.error || "Gagal menghapus budget");
    }
    
    // Refresh list
    await fetchBudgets();
    
    return true;
  }, [accessToken, fetchBudgets]);

  return {
    budgets,
    loading,
    error,
    fetchBudgets,
    createBudget,
    updateBudget,
    deleteBudget,
  };
}
