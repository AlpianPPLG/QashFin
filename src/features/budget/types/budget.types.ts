// Budget Feature Types

export interface Category {
  id: string;
  name: string;
  type: "INCOME" | "EXPENSE";
  icon: string;
  color: string;
  isEssential: boolean;
}

export interface Budget {
  id: string;
  userId: string;
  categoryId: string;
  amount: number;
  spent: number;
  period: string;
  warningAt: number;
  createdAt: string;
  updatedAt: string;
  category?: Category;
}

export interface CreateBudgetData {
  categoryId: string;
  amount: number;
  period: string;
  warningAt?: number;
}

export type UpdateBudgetData = Partial<CreateBudgetData>

export interface BudgetSummary {
  totalBudget: number;
  totalSpent: number;
  budgetUsage: number;
  categoriesOverBudget: number;
  categoriesNearLimit: number;
}

export type BudgetStatus = "safe" | "warning" | "danger";

export function getBudgetStatus(
  spent: number,
  amount: number,
  warningAt: number
): BudgetStatus {
  const percentage = (spent / amount) * 100;
  if (percentage >= 100) return "danger";
  if (percentage >= warningAt) return "warning";
  return "safe";
}

export function getBudgetPercentage(spent: number, amount: number): number {
  if (amount === 0) return 0;
  return Math.min(Math.round((spent / amount) * 100), 100);
}
