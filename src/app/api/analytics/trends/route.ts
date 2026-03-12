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

// GET /api/analytics/trends - Get income/expense trends over time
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

    // Get all transactions within date range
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
      orderBy: { date: "asc" },
    });

    // Determine grouping based on period
    const daysDiff = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
    const groupByMonth = daysDiff > 31;

    // Group transactions by date
    const dateMap = new Map<string, { income: number; expense: number }>();

    transactions.forEach((t: { date: Date | string; type: string; amount: unknown }) => {
      const date = new Date(t.date);
      let dateKey: string;
      
      if (groupByMonth) {
        dateKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
      } else {
        dateKey = date.toISOString().split("T")[0];
      }

      const existing = dateMap.get(dateKey) || { income: 0, expense: 0 };
      const amount = toNumber(t.amount);

      if (t.type === "INCOME") {
        existing.income += amount;
      } else {
        existing.expense += amount;
      }

      dateMap.set(dateKey, existing);
    });

    // Fill in missing dates and calculate running balance
    const trends: Array<{
      date: string;
      income: number;
      expense: number;
      balance: number;
    }> = [];

    let runningBalance = 0;
    const sortedDates = Array.from(dateMap.keys()).sort();

    sortedDates.forEach(date => {
      const data = dateMap.get(date)!;
      runningBalance += data.income - data.expense;

      trends.push({
        date,
        income: data.income,
        expense: data.expense,
        balance: runningBalance,
      });
    });

    return NextResponse.json({ data: trends });
  } catch (error) {
    console.error("Get analytics trends error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
});
