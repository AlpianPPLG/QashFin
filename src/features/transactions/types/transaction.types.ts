// Transaction Feature Types

export type TransactionType = "INCOME" | "EXPENSE";

export interface TransactionCategory {
  id: string;
  name: string;
  type: TransactionType;
  icon: string;
  color: string;
  isEssential: boolean;
}

export interface Transaction {
  id: string;
  userId: string;
  categoryId: string;
  amount: number;
  type: TransactionType;
  description: string | null;
  date: string;
  isNonEssential: boolean;
  createdAt: string;
  updatedAt: string;
  category?: TransactionCategory;
}

export interface CreateTransactionData {
  amount: number;
  type: TransactionType;
  categoryId: string;
  description?: string;
  date: string;
  isNonEssential?: boolean;
}

export type UpdateTransactionData = Partial<CreateTransactionData>

export interface TransactionFilters {
  page?: number;
  limit?: number;
  type?: TransactionType;
  categoryId?: string;
  startDate?: string;
  endDate?: string;
  search?: string;
}

export interface TransactionSummary {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  transactionCount: number;
}
