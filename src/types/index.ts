// Global type definitions for QashFin

// API Response Types
export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
  details?: Array<{
    field: string;
    message: string;
  }>;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// Transaction Types
export type TransactionType = "INCOME" | "EXPENSE";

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
  category?: Category;
}

export interface CreateTransactionInput {
  amount: number;
  type: TransactionType;
  categoryId: string;
  description?: string;
  date: string;
  isNonEssential?: boolean;
}

export type UpdateTransactionInput = Partial<CreateTransactionInput>

// Category Types
export interface Category {
  id: string;
  name: string;
  type: TransactionType;
  icon: string;
  color: string;
  isEssential: boolean;
  isDefault: boolean;
  createdAt: string;
}

// Budget Types
export interface Budget {
  id: string;
  userId: string;
  categoryId: string;
  amount: number;
  spent: number;
  period: string;
  warningAt: number;
  percentage?: number;
  remaining?: number;
  createdAt: string;
  updatedAt: string;
  category?: Category;
}

export interface CreateBudgetInput {
  categoryId: string;
  amount: number;
  period: string;
  warningAt?: number;
}

export type UpdateBudgetInput = Partial<CreateBudgetInput>

// User Types
export interface User {
  id: string;
  email: string;
  name: string;
  monthlyIncome: number;
  savingsTarget: number;
  createdAt: string;
  updatedAt?: string;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

// Savings Mode Types
export interface SavingsMode {
  id: string;
  userId: string;
  isActive: boolean;
  activatedAt: string | null;
  threshold: number;
  dailyAllowance: number;
  createdAt: string;
  updatedAt: string;
}

// Analytics Types
export interface AnalyticsSummary {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  savingsRate: number;
  budgetUsage: number;
  topCategories: Array<{
    categoryId: string;
    categoryName: string;
    total: number;
    percentage: number;
  }>;
}

export interface TrendData {
  date: string;
  income: number;
  expense: number;
}
