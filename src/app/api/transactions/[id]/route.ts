import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { withAuth, AuthenticatedRequest } from "@/lib/auth-middleware";
import { updateTransactionSchema } from "@/lib/validation";

// Helper to safely convert Decimal/number to number
const toNumber = (value: unknown): number => {
  if (typeof value === "number") return value;
  if (typeof value === "object" && value !== null && "toNumber" in value) {
    return (value as { toNumber: () => number }).toNumber();
  }
  return Number(value) || 0;
};

// GET /api/transactions/[id] - Get single transaction
export const GET = withAuth(
  async (request: AuthenticatedRequest, context) => {
    try {
      const user = request.user!;
      if (!context) {
        return NextResponse.json({ error: "Context tidak valid" }, { status: 400 });
      }
      const { id } = await context.params;

      const transaction = await prisma.transaction.findUnique({
        where: { id },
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
      });

      if (!transaction) {
        return NextResponse.json(
          { error: "Transaksi tidak ditemukan" },
          { status: 404 }
        );
      }

      if (transaction.userId !== user.userId) {
        return NextResponse.json(
          { error: "Tidak memiliki akses ke transaksi ini" },
          { status: 403 }
        );
      }

      return NextResponse.json({ data: transaction });
    } catch (error) {
      console.error("Get transaction error:", error);
      return NextResponse.json(
        { error: "Terjadi kesalahan server" },
        { status: 500 }
      );
    }
  }
);

// PUT /api/transactions/[id] - Update transaction
export const PUT = withAuth(
  async (request: AuthenticatedRequest, context) => {
    try {
      const user = request.user!;
      if (!context) {
        return NextResponse.json({ error: "Context tidak valid" }, { status: 400 });
      }
      const { id } = await context.params;
      const body = await request.json();

      // Check if transaction exists and belongs to user
      const existingTransaction = await prisma.transaction.findUnique({
        where: { id },
      });

      if (!existingTransaction) {
        return NextResponse.json(
          { error: "Transaksi tidak ditemukan" },
          { status: 404 }
        );
      }

      if (existingTransaction.userId !== user.userId) {
        return NextResponse.json(
          { error: "Tidak memiliki akses ke transaksi ini" },
          { status: 403 }
        );
      }

      // Validate input
      const result = updateTransactionSchema.safeParse(body);
      if (!result.success) {
        return NextResponse.json(
          { error: "Validasi gagal", details: result.error.flatten().fieldErrors },
          { status: 400 }
        );
      }

      const updates = result.data;

      // If category is being changed, verify it exists and matches type
      if (updates.categoryId) {
        const category = await prisma.category.findUnique({
          where: { id: updates.categoryId },
        });

        if (!category) {
          return NextResponse.json(
            { error: "Kategori tidak ditemukan" },
            { status: 404 }
          );
        }

        const transactionType = updates.type || existingTransaction.type;
        if (category.type !== transactionType) {
          return NextResponse.json(
            { error: "Tipe kategori tidak sesuai dengan tipe transaksi" },
            { status: 400 }
          );
        }
      }

      // Prepare update data
      const updateData: Record<string, unknown> = {};
      if (updates.amount !== undefined) updateData.amount = updates.amount;
      if (updates.type !== undefined) updateData.type = updates.type;
      if (updates.categoryId !== undefined) updateData.categoryId = updates.categoryId;
      if (updates.description !== undefined) updateData.description = updates.description;
      if (updates.date !== undefined) updateData.date = new Date(updates.date);
      if (updates.isNonEssential !== undefined) updateData.isNonEssential = updates.isNonEssential;

      // Update budget spent if amount changed and is expense
      if (existingTransaction.type === "EXPENSE") {
        const oldPeriod = new Date(existingTransaction.date);
        oldPeriod.setDate(1);

        // Decrease old budget spent
        await prisma.budget.updateMany({
          where: {
            userId: user.userId,
            categoryId: existingTransaction.categoryId,
            period: oldPeriod,
          },
          data: {
            spent: {
              decrement: toNumber(existingTransaction.amount),
            },
          },
        });
      }

      // Update transaction
      const updatedTransaction = await prisma.transaction.update({
        where: { id },
        data: updateData,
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
      });

      // Increase new budget spent if expense
      if (updatedTransaction.type === "EXPENSE") {
        const newPeriod = new Date(updatedTransaction.date);
        newPeriod.setDate(1);

        await prisma.budget.updateMany({
          where: {
            userId: user.userId,
            categoryId: updatedTransaction.categoryId,
            period: newPeriod,
          },
          data: {
            spent: {
              increment: toNumber(updatedTransaction.amount),
            },
          },
        });
      }

      return NextResponse.json({
        message: "Transaksi berhasil diperbarui",
        data: updatedTransaction,
      });
    } catch (error) {
      console.error("Update transaction error:", error);
      return NextResponse.json(
        { error: "Terjadi kesalahan server" },
        { status: 500 }
      );
    }
  }
);

// DELETE /api/transactions/[id] - Delete transaction
export const DELETE = withAuth(
  async (request: AuthenticatedRequest, context) => {
    try {
      const user = request.user!;
      if (!context) {
        return NextResponse.json({ error: "Context tidak valid" }, { status: 400 });
      }
      const { id } = await context.params;

      // Check if transaction exists and belongs to user
      const transaction = await prisma.transaction.findUnique({
        where: { id },
      });

      if (!transaction) {
        return NextResponse.json(
          { error: "Transaksi tidak ditemukan" },
          { status: 404 }
        );
      }

      if (transaction.userId !== user.userId) {
        return NextResponse.json(
          { error: "Tidak memiliki akses ke transaksi ini" },
          { status: 403 }
        );
      }

      // Update budget spent if expense
      if (transaction.type === "EXPENSE") {
        const period = new Date(transaction.date);
        period.setDate(1);

        await prisma.budget.updateMany({
          where: {
            userId: user.userId,
            categoryId: transaction.categoryId,
            period,
          },
          data: {
            spent: {
              decrement: toNumber(transaction.amount),
            },
          },
        });
      }

      // Delete transaction
      await prisma.transaction.delete({ where: { id } });

      return NextResponse.json({
        message: "Transaksi berhasil dihapus",
      });
    } catch (error) {
      console.error("Delete transaction error:", error);
      return NextResponse.json(
        { error: "Terjadi kesalahan server" },
        { status: 500 }
      );
    }
  }
);
