"use client";

import { useState, useEffect, useCallback } from "react";
import { transactionService } from "../services/transaction-service";
import {
  Transaction,
  TransactionFilters,
  CreateTransactionData,
  UpdateTransactionData,
} from "../types/transaction.types";

interface UseTransactionsReturn {
  transactions: Transaction[];
  isLoading: boolean;
  error: string | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  } | null;
  refetch: () => Promise<void>;
  createTransaction: (data: CreateTransactionData) => Promise<Transaction>;
  updateTransaction: (
    id: string,
    data: UpdateTransactionData
  ) => Promise<Transaction>;
  deleteTransaction: (id: string) => Promise<void>;
}

export function useTransactions(
  filters: TransactionFilters = {}
): UseTransactionsReturn {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] =
    useState<UseTransactionsReturn["pagination"]>(null);

  const fetchTransactions = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await transactionService.getTransactions(filters);
      setTransactions(response.data);
      setPagination(response.pagination);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal memuat transaksi");
    } finally {
      setIsLoading(false);
    }
  }, [JSON.stringify(filters)]);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const createTransaction = async (
    data: CreateTransactionData
  ): Promise<Transaction> => {
    const newTransaction = await transactionService.createTransaction(data);
    await fetchTransactions(); // Refresh list
    return newTransaction;
  };

  const updateTransaction = async (
    id: string,
    data: UpdateTransactionData
  ): Promise<Transaction> => {
    const updated = await transactionService.updateTransaction(id, data);
    await fetchTransactions(); // Refresh list
    return updated;
  };

  const deleteTransaction = async (id: string): Promise<void> => {
    await transactionService.deleteTransaction(id);
    await fetchTransactions(); // Refresh list
  };

  return {
    transactions,
    isLoading,
    error,
    pagination,
    refetch: fetchTransactions,
    createTransaction,
    updateTransaction,
    deleteTransaction,
  };
}
