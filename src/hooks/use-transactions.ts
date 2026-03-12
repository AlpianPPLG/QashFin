"use client";

import { useState, useCallback } from "react";
import { useAuth } from "@/contexts/auth-context";
import type {
  Transaction,
  CreateTransactionInput,
  UpdateTransactionInput,
  Category,
} from "@/types";

interface UseTransactionsOptions {
  type?: "INCOME" | "EXPENSE";
  categoryId?: string;
  startDate?: string;
  endDate?: string;
}

export function useTransactions(options: UseTransactionsOptions = {}) {
  const { accessToken } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTransactions = useCallback(async () => {
    if (!accessToken) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const params = new URLSearchParams();
      if (options.type) params.append("type", options.type);
      if (options.categoryId) params.append("categoryId", options.categoryId);
      if (options.startDate) params.append("startDate", options.startDate);
      if (options.endDate) params.append("endDate", options.endDate);
      
      const url = `/api/transactions${params.toString() ? `?${params.toString()}` : ""}`;
      
      const res = await fetch(url, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || "Gagal mengambil data transaksi");
      }
      
      setTransactions(data.data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  }, [accessToken, options.type, options.categoryId, options.startDate, options.endDate]);

  const createTransaction = useCallback(async (input: CreateTransactionInput) => {
    if (!accessToken) throw new Error("Unauthorized");
    
    const res = await fetch("/api/transactions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(input),
    });
    
    const data = await res.json();
    
    if (!res.ok) {
      throw new Error(data.error || "Gagal membuat transaksi");
    }
    
    // Refresh list
    await fetchTransactions();
    
    return data.data;
  }, [accessToken, fetchTransactions]);

  const updateTransaction = useCallback(async (id: string, input: UpdateTransactionInput) => {
    if (!accessToken) throw new Error("Unauthorized");
    
    const res = await fetch(`/api/transactions/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(input),
    });
    
    const data = await res.json();
    
    if (!res.ok) {
      throw new Error(data.error || "Gagal mengubah transaksi");
    }
    
    // Refresh list
    await fetchTransactions();
    
    return data.data;
  }, [accessToken, fetchTransactions]);

  const deleteTransaction = useCallback(async (id: string) => {
    if (!accessToken) throw new Error("Unauthorized");
    
    const res = await fetch(`/api/transactions/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
    
    const data = await res.json();
    
    if (!res.ok) {
      throw new Error(data.error || "Gagal menghapus transaksi");
    }
    
    // Refresh list
    await fetchTransactions();
    
    return true;
  }, [accessToken, fetchTransactions]);

  return {
    transactions,
    loading,
    error,
    fetchTransactions,
    createTransaction,
    updateTransaction,
    deleteTransaction,
  };
}

export function useCategories() {
  const { accessToken } = useAuth();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCategories = useCallback(async () => {
    if (!accessToken) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const res = await fetch("/api/categories", {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || "Gagal mengambil kategori");
      }
      
      setCategories(data.data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  }, [accessToken]);

  return {
    categories,
    loading,
    error,
    fetchCategories,
  };
}
