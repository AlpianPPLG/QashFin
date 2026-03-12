import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { withAuth, AuthenticatedRequest } from "@/lib/auth-middleware";
import { createBudgetSchema } from "@/lib/validation";

// Helper to convert Decimal to number
const toNumber = (value: unknown): number => {
  if (typeof value === "number") return value;
  if (typeof value === "object" && value !== null && "toNumber" in value) {
    return (value as { toNumber: () => number }).toNumber();
  }
  return Number(value) || 0;
};

// GET /api/budgets - Get all budgets for user
export const GET = withAuth(async (request: AuthenticatedRequest) => {
  try {
    const user = request.user!;
    const { searchParams } = new URL(request.url);

    const period = searchParams.get("period");

    // Build where clause
    const where: Record<string, unknown> = {
      userId: user.userId,
    };

    if (period) {
      where.period = new Date(period);
    }

    const budgets = await prisma.budget.findMany({
      where,
      include: {
        category: {
          select: {
            id: true,
            name: true,
            icon: true,
            color: true,
            type: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    // Calculate percentages
    const budgetsWithProgress = budgets.map((budget: typeof budgets[number]) => {
      const amount = toNumber(budget.amount);
      const spent = toNumber(budget.spent);
      return {
        ...budget,
        amount,
        spent,
        percentage: amount > 0 ? Math.round((spent / amount) * 100) : 0,
        remaining: amount - spent,
      };
    });

    return NextResponse.json({ data: budgetsWithProgress });
  } catch (error) {
    console.error("Get budgets error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
});

// POST /api/budgets - Create new budget
export const POST = withAuth(async (request: AuthenticatedRequest) => {
  try {
    const user = request.user!;
    const body = await request.json();

    // Validate input
    const result = createBudgetSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: "Validasi gagal", details: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { categoryId, amount, period, warningAt } = result.data;

    // Verify category exists and is expense type
    const category = await prisma.category.findUnique({
      where: { id: categoryId },
    });

    if (!category) {
      return NextResponse.json(
        { error: "Kategori tidak ditemukan" },
        { status: 404 }
      );
    }

    if (category.type !== "EXPENSE") {
      return NextResponse.json(
        { error: "Budget hanya bisa dibuat untuk kategori pengeluaran" },
        { status: 400 }
      );
    }

    // Check if budget already exists for this category and period
    const periodDate = new Date(period);
    const existingBudget = await prisma.budget.findFirst({
      where: {
        userId: user.userId,
        categoryId,
        period: periodDate,
      },
    });

    if (existingBudget) {
      return NextResponse.json(
        { error: "Budget untuk kategori dan periode ini sudah ada" },
        { status: 400 }
      );
    }

    // Calculate current spent from existing transactions
    const startOfMonth = new Date(periodDate);
    const endOfMonth = new Date(periodDate.getFullYear(), periodDate.getMonth() + 1, 0);

    const transactions = await prisma.transaction.aggregate({
      where: {
        userId: user.userId,
        categoryId,
        type: "EXPENSE",
        date: {
          gte: startOfMonth,
          lte: endOfMonth,
        },
      },
      _sum: {
        amount: true,
      },
    });

    const spent = toNumber(transactions._sum.amount);

    // Create budget
    const budget = await prisma.budget.create({
      data: {
        userId: user.userId,
        categoryId,
        amount,
        spent,
        period: periodDate,
        warningAt: warningAt || 80,
      },
      include: {
        category: {
          select: {
            id: true,
            name: true,
            icon: true,
            color: true,
            type: true,
          },
        },
      },
    });

    return NextResponse.json(
      {
        message: "Budget berhasil dibuat",
        data: {
          ...budget,
          percentage: amount > 0 ? Math.round((spent / amount) * 100) : 0,
          remaining: amount - spent,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create budget error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
});
