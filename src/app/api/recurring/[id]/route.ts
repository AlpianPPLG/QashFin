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

// GET /api/recurring/[id] - Get single recurring transaction
export const GET = withAuth(async (request: AuthenticatedRequest, context) => {
  try {
    const user = request.user!;
    if (!context) {
      return NextResponse.json({ error: "Context tidak valid" }, { status: 400 });
    }
    const { id } = await context.params;

    const recurring = await prisma.recurringTransaction.findFirst({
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

    if (!recurring) {
      return NextResponse.json(
        { error: "Transaksi berulang tidak ditemukan" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      ...recurring,
      amount: toNumber(recurring.amount),
    });
  } catch (error) {
    console.error("Get recurring transaction error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
});

// PATCH /api/recurring/[id] - Update recurring transaction
export const PATCH = withAuth(async (request: AuthenticatedRequest, context) => {
  try {
    const user = request.user!;
    if (!context) {
      return NextResponse.json({ error: "Context tidak valid" }, { status: 400 });
    }
    const { id } = await context.params;
    const body = await request.json();

    // Find existing
    const existing = await prisma.recurringTransaction.findFirst({
      where: {
        id,
        userId: user.userId,
      },
    });

    if (!existing) {
      return NextResponse.json(
        { error: "Transaksi berulang tidak ditemukan" },
        { status: 404 }
      );
    }

    const { name, amount, categoryId, frequency, endDate, isActive } = body;

    const updateData: Record<string, unknown> = {};

    if (name !== undefined) {
      if (name.trim().length < 2) {
        return NextResponse.json(
          { error: "Nama harus minimal 2 karakter" },
          { status: 400 }
        );
      }
      updateData.name = name.trim();
    }

    if (amount !== undefined) {
      if (amount <= 0) {
        return NextResponse.json(
          { error: "Jumlah harus lebih dari 0" },
          { status: 400 }
        );
      }
      updateData.amount = Math.round(amount);
    }

    if (categoryId !== undefined) {
      const category = await prisma.category.findUnique({
        where: { id: categoryId },
      });

      if (!category) {
        return NextResponse.json(
          { error: "Kategori tidak ditemukan" },
          { status: 404 }
        );
      }

      if (category.type !== existing.type) {
        return NextResponse.json(
          { error: "Tipe kategori tidak sesuai" },
          { status: 400 }
        );
      }

      updateData.categoryId = categoryId;
    }

    if (frequency !== undefined) {
      if (!["DAILY", "WEEKLY", "MONTHLY", "YEARLY"].includes(frequency)) {
        return NextResponse.json(
          { error: "Frekuensi tidak valid" },
          { status: 400 }
        );
      }
      updateData.frequency = frequency;
    }

    if (endDate !== undefined) {
      updateData.endDate = endDate ? new Date(endDate) : null;
    }

    if (isActive !== undefined) {
      updateData.isActive = Boolean(isActive);
    }

    const updated = await prisma.recurringTransaction.update({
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

    return NextResponse.json({
      ...updated,
      amount: toNumber(updated.amount),
    });
  } catch (error) {
    console.error("Update recurring transaction error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
});

// DELETE /api/recurring/[id] - Delete recurring transaction
export const DELETE = withAuth(async (request: AuthenticatedRequest, context) => {
  try {
    const user = request.user!;
    if (!context) {
      return NextResponse.json({ error: "Context tidak valid" }, { status: 400 });
    }
    const { id } = await context.params;

    // Find existing
    const existing = await prisma.recurringTransaction.findFirst({
      where: {
        id,
        userId: user.userId,
      },
    });

    if (!existing) {
      return NextResponse.json(
        { error: "Transaksi berulang tidak ditemukan" },
        { status: 404 }
      );
    }

    await prisma.recurringTransaction.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete recurring transaction error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
});
