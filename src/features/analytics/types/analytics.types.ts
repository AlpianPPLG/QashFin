// Analytics Feature Types

export interface CategoryBreakdown {
  categoryId: string;
  categoryName: string;
  categoryIcon: string;
  categoryColor: string;
  total: number;
  percentage: number;
  count: number;
}

export interface TrendDataPoint {
  date: string;
  income: number;
  expense: number;
  balance: number;
}

export interface AnalyticsSummary {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  savingsRate: number;
  budgetUsage: number;
  transactionCount: number;
  averageExpensePerDay: number;
}

export interface NonEssentialRecap {
  totalNonEssential: number;
  percentageOfExpense: number;
  topCategories: Array<{
    categoryName: string;
    categoryIcon: string;
    total: number;
    count: number;
  }>;
  suggestions: string[];
}

export interface AnalyticsFilters {
  startDate?: string;
  endDate?: string;
  period?: "week" | "month" | "quarter" | "year";
}
