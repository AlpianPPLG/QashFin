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

// GET /api/recurring - Get all recurring transactions
export const GET = withAuth(async (request: AuthenticatedRequest) => {
  try {
    const user = request.user!;
    const { searchParams } = new URL(request.url);
    
    const isActive = searchParams.get("active");
    const type = searchParams.get("type");

    const where: Record<string, unknown> = { userId: user.userId };
    
    if (isActive !== null) {
      where.isActive = isActive === "true";
    }
    
    if (type && (type === "INCOME" || type === "EXPENSE")) {
      where.type = type;
    }

    const recurring = await prisma.recurringTransaction.findMany({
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
      orderBy: { nextDueDate: "asc" },
    });

    const data = recurring.map((r: typeof recurring[number]) => ({
      ...r,
      amount: toNumber(r.amount),
    }));

    return NextResponse.json({ data });
  } catch (error) {
    console.error("Get recurring transactions error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
});

// POST /api/recurring - Create recurring transaction
export const POST = withAuth(async (request: AuthenticatedRequest) => {
  try {
    const user = request.user!;
    const body = await request.json();

    const { name, amount, type, categoryId, frequency, startDate, endDate } = body;

    // Validation
    if (!name || name.trim().length < 2) {
      return NextResponse.json(
        { error: "Nama harus minimal 2 karakter" },
        { status: 400 }
      );
    }

    if (!amount || amount <= 0) {
      return NextResponse.json(
        { error: "Jumlah harus lebih dari 0" },
        { status: 400 }
      );
    }

    if (!type || !["INCOME", "EXPENSE"].includes(type)) {
      return NextResponse.json(
        { error: "Tipe harus INCOME atau EXPENSE" },
        { status: 400 }
      );
    }

    if (!categoryId) {
      return NextResponse.json(
        { error: "Kategori harus dipilih" },
        { status: 400 }
      );
    }

    if (!frequency || !["DAILY", "WEEKLY", "MONTHLY", "YEARLY"].includes(frequency)) {
      return NextResponse.json(
        { error: "Frekuensi tidak valid" },
        { status: 400 }
      );
    }

    // Verify category exists and matches type
    const category = await prisma.category.findUnique({
      where: { id: categoryId },
    });

    if (!category) {
      return NextResponse.json(
        { error: "Kategori tidak ditemukan" },
        { status: 404 }
      );
    }

    if (category.type !== type) {
      return NextResponse.json(
        { error: "Tipe kategori tidak sesuai" },
        { status: 400 }
      );
    }

    // Calculate next due date
    const start = startDate ? new Date(startDate) : new Date();
    start.setHours(0, 0, 0, 0);

    const recurring = await prisma.recurringTransaction.create({
      data: {
        userId: user.userId,
        name: name.trim(),
        amount: Math.round(amount),
        type,
        categoryId,
        frequency,
        startDate: start,
        endDate: endDate ? new Date(endDate) : null,
        nextDueDate: start,
        isActive: true,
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

    return NextResponse.json({
      ...recurring,
      amount: toNumber(recurring.amount),
    }, { status: 201 });
  } catch (error) {
    console.error("Create recurring transaction error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
});
