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

// GET /api/analytics/non-essential - Get non-essential spending recap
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

    // Get all expense transactions
    const allExpenses = await prisma.transaction.findMany({
      where: {
        userId: user.userId,
        type: "EXPENSE",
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
            isEssential: true,
          },
        },
      },
    });

    // Separate non-essential transactions (either marked or from non-essential categories)
    const nonEssentialTransactions = allExpenses.filter(
      (t: { isNonEssential: boolean; category: { isEssential: boolean } }) => t.isNonEssential || !t.category.isEssential
    );

    // Calculate totals
    const totalExpense = allExpenses.reduce((sum: number, t: { amount: unknown }) => sum + toNumber(t.amount), 0);
    const totalNonEssential = nonEssentialTransactions.reduce((sum: number, t: { amount: unknown }) => sum + toNumber(t.amount), 0);
    const percentageOfExpense = totalExpense > 0 
      ? Math.round((totalNonEssential / totalExpense) * 100) 
      : 0;

    // Group non-essential by category
    const categoryMap = new Map<string, {
      categoryName: string;
      categoryIcon: string;
      total: number;
      count: number;
    }>();

    nonEssentialTransactions.forEach((t: { categoryId: string; amount: unknown; category: { name: string; icon: string } }) => {
      const existing = categoryMap.get(t.categoryId);
      const amount = toNumber(t.amount);

      if (existing) {
        existing.total += amount;
        existing.count += 1;
      } else {
        categoryMap.set(t.categoryId, {
          categoryName: t.category.name,
          categoryIcon: t.category.icon,
          total: amount,
          count: 1,
        });
      }
    });

    // Sort by total and get top categories
    const topCategories = Array.from(categoryMap.values())
      .sort((a, b) => b.total - a.total)
      .slice(0, 5);

    // Generate suggestions based on spending patterns
    const suggestions: string[] = [];

    if (percentageOfExpense > 50) {
      suggestions.push("Pengeluaran non-esensial lebih dari 50% total. Pertimbangkan untuk mengurangi.");
    }

    if (topCategories.length > 0) {
      const topCategory = topCategories[0];
      suggestions.push(`Kategori "${topCategory.categoryName}" adalah pengeluaran non-esensial terbesar.`);
    }

    if (percentageOfExpense > 30) {
      suggestions.push("Coba tetapkan target maksimal 30% untuk pengeluaran non-esensial.");
    }

    if (nonEssentialTransactions.length > 10) {
      suggestions.push("Banyak transaksi non-esensial. Pertimbangkan untuk lebih selektif.");
    }

    const recap = {
      totalNonEssential,
      percentageOfExpense,
      topCategories,
      suggestions,
      period: {
        start: startDate.toISOString(),
        end: endDate.toISOString(),
      },
    };

    return NextResponse.json({ data: recap });
  } catch (error) {
    console.error("Get non-essential recap error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
});
