import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { withAuth, AuthenticatedRequest } from "@/lib/auth-middleware";

// Helper to convert any number type to plain number
const toNumber = (value: unknown): number => {
  if (typeof value === "number") return value;
  if (typeof value === "object" && value !== null && "toNumber" in value) {
    return (value as { toNumber: () => number }).toNumber();
  }
  return Number(value) || 0;
};

// GET /api/savings-mode/status - Get detailed savings mode status
export const GET = withAuth(async (request: AuthenticatedRequest) => {
  try {
    const user = request.user!;

    // Get savings mode
    let savingsMode = await prisma.savingsMode.findUnique({
      where: { userId: user.userId },
    });

    if (!savingsMode) {
      savingsMode = await prisma.savingsMode.create({
        data: {
          userId: user.userId,
          threshold: 500000,
          dailyAllowance: 50000,
        },
      });
    }

    // Calculate current balance
    const transactions = await prisma.transaction.findMany({
      where: { userId: user.userId },
      select: { type: true, amount: true },
    });

    const totalIncome = transactions
      .filter((t: { type: string }) => t.type === "INCOME")
      .reduce((sum: number, t: { amount: unknown }) => sum + toNumber(t.amount), 0);
    const totalExpense = transactions
      .filter((t: { type: string }) => t.type === "EXPENSE")
      .reduce((sum: number, t: { amount: unknown }) => sum + toNumber(t.amount), 0);
    const currentBalance = totalIncome - totalExpense;

    // Calculate today's spending
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const todayTransactions = await prisma.transaction.findMany({
      where: {
        userId: user.userId,
        type: "EXPENSE",
        date: {
          gte: today,
          lt: tomorrow,
        },
      },
      select: { amount: true },
    });

    const todaySpent = todayTransactions.reduce((sum: number, t: { amount: unknown }) => sum + toNumber(t.amount), 0);

    // Calculate days active
    let daysActive = 0;
    if (savingsMode.isActive && savingsMode.activatedAt) {
      const activatedDate = new Date(savingsMode.activatedAt);
      const diffTime = Math.abs(today.getTime() - activatedDate.getTime());
      daysActive = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    }

    // Calculate recovery progress (how close to exiting savings mode)
    const threshold = toNumber(savingsMode.threshold);
    let recoveryProgress = 0;
    if (threshold > 0) {
      recoveryProgress = Math.min(100, Math.round((currentBalance / (threshold * 2)) * 100));
    }

    const dailyAllowance = toNumber(savingsMode.dailyAllowance);

    const status = {
      isActive: savingsMode.isActive,
      activatedAt: savingsMode.activatedAt,
      daysActive,
      currentBalance,
      threshold,
      dailyAllowance,
      todaySpent,
      remainingAllowance: Math.max(0, dailyAllowance - todaySpent),
      recoveryProgress,
      // Auto-activation check
      shouldAutoActivate: currentBalance < threshold && !savingsMode.isActive,
    };

    return NextResponse.json({ data: status });
  } catch (error) {
    console.error("Get savings mode status error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
});
