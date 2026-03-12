import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { withAuth, AuthenticatedRequest } from "@/lib/auth-middleware";
import { updateBudgetSchema } from "@/lib/validation";

// Helper to convert Decimal to number
const toNumber = (value: unknown): number => {
  if (typeof value === "number") return value;
  if (typeof value === "object" && value !== null && "toNumber" in value) {
    return (value as { toNumber: () => number }).toNumber();
  }
  return Number(value) || 0;
};

// GET /api/budgets/[id] - Get single budget
export const GET = withAuth(
  async (request: AuthenticatedRequest, context) => {
    try {
      const user = request.user!;
      if (!context) {
        return NextResponse.json({ error: "Context tidak valid" }, { status: 400 });
      }
      const { id } = await context.params;

      const budget = await prisma.budget.findFirst({
        where: {
          id,
          userId: user.userId,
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

      if (!budget) {
        return NextResponse.json(
          { error: "Budget tidak ditemukan" },
          { status: 404 }
        );
      }

      const amount = toNumber(budget.amount);
      const spent = toNumber(budget.spent);

      return NextResponse.json({
        data: {
          ...budget,
          amount,
          spent,
          percentage: amount > 0 ? Math.round((spent / amount) * 100) : 0,
          remaining: amount - spent,
        },
      });
    } catch (error) {
      console.error("Get budget error:", error);
      return NextResponse.json(
        { error: "Terjadi kesalahan server" },
        { status: 500 }
      );
    }
  }
);

// PUT /api/budgets/[id] - Update budget
export const PUT = withAuth(
  async (request: AuthenticatedRequest, context) => {
    try {
      const user = request.user!;
      if (!context) {
        return NextResponse.json({ error: "Context tidak valid" }, { status: 400 });
      }
      const { id } = await context.params;
      const body = await request.json();

      // Check if budget exists and belongs to user
      const existingBudget = await prisma.budget.findFirst({
        where: {
          id,
          userId: user.userId,
        },
      });

      if (!existingBudget) {
        return NextResponse.json(
          { error: "Budget tidak ditemukan" },
          { status: 404 }
        );
      }

      // Validate input
      const result = updateBudgetSchema.safeParse(body);
      if (!result.success) {
        return NextResponse.json(
          {
            error: "Validasi gagal",
            details: result.error.flatten().fieldErrors,
          },
          { status: 400 }
        );
      }

      const { categoryId, amount, period, warningAt, spent } = result.data;

      // If changing category, verify it exists and is expense type
      if (categoryId && categoryId !== existingBudget.categoryId) {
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
            { error: "Budget hanya untuk kategori pengeluaran" },
            { status: 400 }
          );
        }
      }

      // Build update data
      const updateData: Record<string, unknown> = {};
      if (categoryId !== undefined) updateData.categoryId = categoryId;
      if (amount !== undefined) updateData.amount = amount;
      if (period !== undefined) updateData.period = new Date(period);
      if (warningAt !== undefined) updateData.warningAt = warningAt;
      if (spent !== undefined) updateData.spent = spent;

      const budget = await prisma.budget.update({
        where: { id },
        data: updateData,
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

      const budgetAmount = toNumber(budget.amount);
      const budgetSpent = toNumber(budget.spent);

      return NextResponse.json({
        message: "Budget berhasil diperbarui",
        data: {
          ...budget,
          amount: budgetAmount,
          spent: budgetSpent,
          percentage:
            budgetAmount > 0
              ? Math.round((budgetSpent / budgetAmount) * 100)
              : 0,
          remaining: budgetAmount - budgetSpent,
        },
      });
    } catch (error) {
      console.error("Update budget error:", error);
      return NextResponse.json(
        { error: "Terjadi kesalahan server" },
        { status: 500 }
      );
    }
  }
);

// DELETE /api/budgets/[id] - Delete budget
export const DELETE = withAuth(
  async (request: AuthenticatedRequest, context) => {
    try {
      const user = request.user!;
      if (!context) {
        return NextResponse.json({ error: "Context tidak valid" }, { status: 400 });
      }
      const { id } = await context.params;

      // Check if budget exists and belongs to user
      const existingBudget = await prisma.budget.findFirst({
        where: {
          id,
          userId: user.userId,
        },
      });

      if (!existingBudget) {
        return NextResponse.json(
          { error: "Budget tidak ditemukan" },
          { status: 404 }
        );
      }

      await prisma.budget.delete({
        where: { id },
      });

      return NextResponse.json({
        message: "Budget berhasil dihapus",
      });
    } catch (error) {
      console.error("Delete budget error:", error);
      return NextResponse.json(
        { error: "Terjadi kesalahan server" },
        { status: 500 }
      );
    }
  }
);
