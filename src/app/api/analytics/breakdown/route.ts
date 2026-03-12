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

// GET /api/analytics/breakdown - Get expense breakdown by category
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

    // Get expense transactions with category
    const transactions = await prisma.transaction.findMany({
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
            color: true,
          },
        },
      },
    });

    // Group by category
    const categoryMap = new Map<string, {
      categoryId: string;
      categoryName: string;
      categoryIcon: string;
      categoryColor: string;
      total: number;
      count: number;
    }>();

    transactions.forEach((t: { categoryId: string; amount: unknown; category: { id: string; name: string; icon: string; color: string } }) => {
      const existing = categoryMap.get(t.categoryId);
      const amount = toNumber(t.amount);
      
      if (existing) {
        existing.total += amount;
        existing.count += 1;
      } else {
        categoryMap.set(t.categoryId, {
          categoryId: t.category.id,
          categoryName: t.category.name,
          categoryIcon: t.category.icon,
          categoryColor: t.category.color,
          total: amount,
          count: 1,
        });
      }
    });

    // Calculate total expense
    const totalExpense = Array.from(categoryMap.values()).reduce((sum, c) => sum + c.total, 0);

    // Convert to array with percentages and sort by total
    const breakdown = Array.from(categoryMap.values())
      .map(c => ({
        ...c,
        percentage: totalExpense > 0 ? Math.round((c.total / totalExpense) * 100) : 0,
      }))
      .sort((a, b) => b.total - a.total);

    return NextResponse.json({ data: breakdown });
  } catch (error) {
    console.error("Get category breakdown error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
});
