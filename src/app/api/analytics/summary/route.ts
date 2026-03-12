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

// GET /api/analytics/summary - Get analytics summary
export const GET = withAuth(async (request: AuthenticatedRequest) => {
  try {
    const user = request.user!;
    const { searchParams } = new URL(request.url);

    // Parse date filters
    const period = searchParams.get("period") || "month";
    const startDateParam = searchParams.get("startDate");
    const endDateParam = searchParams.get("endDate");

    let startDate: Date;
    let endDate: Date = new Date();

    if (startDateParam && endDateParam) {
      startDate = new Date(startDateParam);
      endDate = new Date(endDateParam);
    } else {
      // Calculate based on period
      startDate = new Date();
      switch (period) {
        case "week":
          startDate.setDate(startDate.getDate() - 7);
          break;
        case "month":
          startDate.setMonth(startDate.getMonth() - 1);
          break;
        case "quarter":
          startDate.setMonth(startDate.getMonth() - 3);
          break;
        case "year":
          startDate.setFullYear(startDate.getFullYear() - 1);
          break;
        default:
          startDate.setMonth(startDate.getMonth() - 1);
      }
    }

    // Get transactions within date range
    const transactions = await prisma.transaction.findMany({
      where: {
        userId: user.userId,
        date: {
          gte: startDate,
          lte: endDate,
        },
      },
      select: {
        type: true,
        amount: true,
        date: true,
      },
    });

    // Calculate totals
    const totalIncome = transactions
      .filter((t: { type: string }) => t.type === "INCOME")
      .reduce((sum: number, t: { amount: unknown }) => sum + toNumber(t.amount), 0);
    
    const totalExpense = transactions
      .filter((t: { type: string }) => t.type === "EXPENSE")
      .reduce((sum: number, t: { amount: unknown }) => sum + toNumber(t.amount), 0);

    const balance = totalIncome - totalExpense;
    const savingsRate = totalIncome > 0 ? Math.round((balance / totalIncome) * 100) : 0;

    // Get budget usage
    const currentMonth = new Date();
    currentMonth.setDate(1);
    currentMonth.setHours(0, 0, 0, 0);

    const budgets = await prisma.budget.findMany({
      where: {
        userId: user.userId,
        period: currentMonth,
      },
      select: {
        amount: true,
        spent: true,
      },
    });

    const totalBudget = budgets.reduce((sum: number, b: { amount: unknown }) => sum + toNumber(b.amount), 0);
    const totalSpent = budgets.reduce((sum: number, b: { spent: unknown }) => sum + toNumber(b.spent), 0);
    const budgetUsage = totalBudget > 0 ? Math.round((totalSpent / totalBudget) * 100) : 0;

    // Calculate average expense per day
    const daysDiff = Math.max(1, Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)));
    const averageExpensePerDay = Math.round(totalExpense / daysDiff);

    const summary = {
      totalIncome,
      totalExpense,
      balance,
      savingsRate,
      budgetUsage,
      transactionCount: transactions.length,
      averageExpensePerDay,
      period: {
        start: startDate.toISOString(),
        end: endDate.toISOString(),
      },
    };

    return NextResponse.json({ data: summary });
  } catch (error) {
    console.error("Get analytics summary error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
});
