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

// GET /api/reports/monthly - Get monthly report
export const GET = withAuth(async (request: AuthenticatedRequest) => {
  try {
    const user = request.user!;
    const { searchParams } = new URL(request.url);

    // Get month and year from query params (default to current month)
    const now = new Date();
    const year = parseInt(searchParams.get("year") || String(now.getFullYear()));
    const month = parseInt(searchParams.get("month") || String(now.getMonth() + 1));

    // Calculate date range for the month
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0, 23, 59, 59, 999);

    // Get previous month for comparison
    const prevStartDate = new Date(year, month - 2, 1);
    const prevEndDate = new Date(year, month - 1, 0, 23, 59, 59, 999);

    // Fetch current month transactions
    const transactions = await prisma.transaction.findMany({
      where: {
        userId: user.userId,
        date: {
          gte: startDate,
          lte: endDate,
        },
      },
      include: {
        category: {
          select: {
            id: true,
            name: true,
            icon: true,
            color: true,
            isEssential: true,
          },
        },
      },
      orderBy: { date: "desc" },
    });

    // Fetch previous month transactions for comparison
    const prevTransactions = await prisma.transaction.findMany({
      where: {
        userId: user.userId,
        date: {
          gte: prevStartDate,
          lte: prevEndDate,
        },
      },
      select: { type: true, amount: true },
    });

    // Calculate current month totals
    const totalIncome = transactions
      .filter((t: { type: string }) => t.type === "INCOME")
      .reduce((sum: number, t: { amount: unknown }) => sum + toNumber(t.amount), 0);
    
    const totalExpense = transactions
      .filter((t: { type: string }) => t.type === "EXPENSE")
      .reduce((sum: number, t: { amount: unknown }) => sum + toNumber(t.amount), 0);

    const balance = totalIncome - totalExpense;
    const savingsRate = totalIncome > 0 ? Math.round((balance / totalIncome) * 100) : 0;

    // Calculate previous month totals
    const prevIncome = prevTransactions
      .filter((t: { type: string }) => t.type === "INCOME")
      .reduce((sum: number, t: { amount: unknown }) => sum + toNumber(t.amount), 0);
    
    const prevExpense = prevTransactions
      .filter((t: { type: string }) => t.type === "EXPENSE")
      .reduce((sum: number, t: { amount: unknown }) => sum + toNumber(t.amount), 0);

    // Calculate changes
    const incomeChange = prevIncome > 0 
      ? Math.round(((totalIncome - prevIncome) / prevIncome) * 100) 
      : 0;
    const expenseChange = prevExpense > 0 
      ? Math.round(((totalExpense - prevExpense) / prevExpense) * 100) 
      : 0;

    // Group expenses by category
    const expensesByCategory = new Map<string, {
      categoryId: string;
      categoryName: string;
      categoryIcon: string;
      categoryColor: string;
      isEssential: boolean;
      total: number;
      count: number;
    }>();

    transactions
      .filter((t: { type: string }) => t.type === "EXPENSE")
      .forEach((t: { categoryId: string; amount: unknown; category: { id: string; name: string; icon: string; color: string; isEssential: boolean } }) => {
        const existing = expensesByCategory.get(t.categoryId);
        const amount = toNumber(t.amount);
        
        if (existing) {
          existing.total += amount;
          existing.count += 1;
        } else {
          expensesByCategory.set(t.categoryId, {
            categoryId: t.category.id,
            categoryName: t.category.name,
            categoryIcon: t.category.icon,
            categoryColor: t.category.color,
            isEssential: t.category.isEssential,
            total: amount,
            count: 1,
          });
        }
      });

    const categoryBreakdown = Array.from(expensesByCategory.values())
      .map(c => ({
        ...c,
        percentage: totalExpense > 0 ? Math.round((c.total / totalExpense) * 100) : 0,
      }))
      .sort((a, b) => b.total - a.total);

    // Calculate daily spending pattern
    const dailySpending: { date: string; amount: number }[] = [];
    const daysInMonth = endDate.getDate();
    
    for (let day = 1; day <= daysInMonth; day++) {
      const dayDate = new Date(year, month - 1, day);
      const dayTransactions = transactions.filter((t: { type: string; date: Date | string }) => {
        const tDate = new Date(t.date);
        return t.type === "EXPENSE" && 
               tDate.getDate() === day && 
               tDate.getMonth() === month - 1 && 
               tDate.getFullYear() === year;
      });
      
      dailySpending.push({
        date: dayDate.toISOString().split("T")[0],
        amount: dayTransactions.reduce((sum: number, t: { amount: unknown }) => sum + toNumber(t.amount), 0),
      });
    }

    // Get budget status
    const budgetPeriod = new Date(year, month - 1, 1);
    const budgets = await prisma.budget.findMany({
      where: {
        userId: user.userId,
        period: budgetPeriod,
      },
      include: {
        category: {
          select: {
            id: true,
            name: true,
            icon: true,
          },
        },
      },
    });

    const budgetSummary = budgets.map((b: typeof budgets[number]) => ({
      categoryId: b.categoryId,
      categoryName: b.category.name,
      categoryIcon: b.category.icon,
      budgetAmount: toNumber(b.amount),
      spent: toNumber(b.spent),
      percentage: toNumber(b.amount) > 0 
        ? Math.round((toNumber(b.spent) / toNumber(b.amount)) * 100) 
        : 0,
      status: toNumber(b.spent) >= toNumber(b.amount) 
        ? "overbudget" 
        : toNumber(b.spent) >= toNumber(b.amount) * 0.8 
          ? "warning" 
          : "normal",
    }));

    // Top transactions
    const topExpenses = transactions
      .filter((t: { type: string }) => t.type === "EXPENSE")
      .sort((a: { amount: unknown }, b: { amount: unknown }) => toNumber(b.amount) - toNumber(a.amount))
      .slice(0, 5)
      .map((t: { id: string; amount: unknown; description: string; date: Date | string; category: { id: string; name: string; icon: string; color: string; isEssential: boolean } }) => ({
        id: t.id,
        amount: toNumber(t.amount),
        description: t.description,
        date: t.date,
        category: t.category,
      }));

    // Generate insights
    const insights: string[] = [];
    
    if (savingsRate >= 20) {
      insights.push(`Bagus! Savings rate ${savingsRate}% sudah di atas target 20%.`);
    } else if (savingsRate > 0) {
      insights.push(`Savings rate ${savingsRate}% masih di bawah target 20%. Coba kurangi pengeluaran non-esensial.`);
    } else {
      insights.push("Pengeluaran melebihi pemasukan. Perlu evaluasi keuangan segera.");
    }

    if (expenseChange > 20) {
      insights.push(`Pengeluaran naik ${expenseChange}% dibanding bulan lalu.`);
    } else if (expenseChange < -10) {
      insights.push(`Pengeluaran turun ${Math.abs(expenseChange)}% dibanding bulan lalu. Bagus!`);
    }

    const nonEssentialTotal = categoryBreakdown
      .filter(c => !c.isEssential)
      .reduce((sum, c) => sum + c.total, 0);
    
    if (totalExpense > 0 && (nonEssentialTotal / totalExpense) > 0.4) {
      insights.push(`${Math.round((nonEssentialTotal / totalExpense) * 100)}% pengeluaran untuk non-esensial. Pertimbangkan untuk mengurangi.`);
    }

    const report = {
      period: {
        year,
        month,
        monthName: new Date(year, month - 1).toLocaleDateString("id-ID", { month: "long" }),
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
      },
      summary: {
        totalIncome,
        totalExpense,
        balance,
        savingsRate,
        transactionCount: transactions.length,
        averageDailyExpense: Math.round(totalExpense / daysInMonth),
      },
      comparison: {
        incomeChange,
        expenseChange,
        previousIncome: prevIncome,
        previousExpense: prevExpense,
      },
      categoryBreakdown,
      dailySpending,
      budgetSummary,
      topExpenses,
      insights,
    };

    return NextResponse.json({ data: report });
  } catch (error) {
    console.error("Get monthly report error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
});
