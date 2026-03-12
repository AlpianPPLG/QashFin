import { apiClient } from "@/lib/api";
import { PaginatedResponse } from "@/types";
import {
  Transaction,
  TransactionFilters,
  CreateTransactionData,
  UpdateTransactionData,
  TransactionSummary,
} from "../types/transaction.types";

interface TransactionListResponse {
  data: Transaction[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export const transactionService = {
  /**
   * Get list of transactions with optional filters
   */
  getTransactions: async (
    filters: TransactionFilters = {}
  ): Promise<TransactionListResponse> => {
    const params = new URLSearchParams();

    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        params.append(key, String(value));
      }
    });

    const queryString = params.toString();
    const endpoint = `/transactions${queryString ? `?${queryString}` : ""}`;

    return apiClient.get<TransactionListResponse>(endpoint);
  },

  /**
   * Get single transaction by ID
   */
  getTransaction: async (id: string): Promise<Transaction> => {
    return apiClient.get<Transaction>(`/transactions/${id}`);
  },

  /**
   * Create new transaction
   */
  createTransaction: async (
    data: CreateTransactionData
  ): Promise<Transaction> => {
    return apiClient.post<Transaction>("/transactions", data);
  },

  /**
   * Update existing transaction
   */
  updateTransaction: async (
    id: string,
    data: UpdateTransactionData
  ): Promise<Transaction> => {
    return apiClient.put<Transaction>(`/transactions/${id}`, data);
  },

  /**
   * Delete transaction
   */
  deleteTransaction: async (id: string): Promise<void> => {
    return apiClient.delete(`/transactions/${id}`);
  },

  /**
   * Get transaction summary (totals)
   */
  getSummary: async (period?: string): Promise<TransactionSummary> => {
    const endpoint = period
      ? `/transactions/summary?period=${period}`
      : "/transactions/summary";
    return apiClient.get<TransactionSummary>(endpoint);
  },
};
