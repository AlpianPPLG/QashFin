// Savings Mode Feature Types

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

export interface UpdateSavingsModeData {
  threshold?: number;
  dailyAllowance?: number;
}

export interface SavingsModeStatus {
  isActive: boolean;
  activatedAt: string | null;
  daysActive: number;
  currentBalance: number;
  threshold: number;
  dailyAllowance: number;
  todaySpent: number;
  remainingAllowance: number;
  recoveryProgress: number; // Percentage to exit savings mode
  shouldAutoActivate: boolean; // True if balance below threshold and not active
}
