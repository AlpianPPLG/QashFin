import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { withAuth, AuthenticatedRequest } from "@/lib/auth-middleware";

// GET /api/profile - Get user profile
export const GET = withAuth(async (request: AuthenticatedRequest) => {
  try {
    const user = request.user!;

    const userData = await prisma.user.findUnique({
      where: { id: user.userId },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
        _count: {
          select: {
            transactions: true,
            budgets: true,
          },
        },
      },
    });

    // Count categories (shared across all users)
    const categoryCount = await prisma.category.count();

    if (!userData) {
      return NextResponse.json(
        { error: "User tidak ditemukan" },
        { status: 404 }
      );
    }

    // Get savings mode settings
    const savingsMode = await prisma.savingsMode.findUnique({
      where: { userId: user.userId },
      select: {
        isActive: true,
        threshold: true,
        dailyAllowance: true,
      },
    });

    return NextResponse.json({
      ...userData,
      _count: {
        ...userData._count,
        categories: categoryCount,
      },
      savingsModeSettings: savingsMode ? {
        isEnabled: savingsMode.isActive,
        budgetLimit: savingsMode.threshold,
        dailyAllowance: savingsMode.dailyAllowance,
      } : null,
    });
  } catch (error) {
    console.error("Get profile error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
});

// PATCH /api/profile - Update user profile
export const PATCH = withAuth(async (request: AuthenticatedRequest) => {
  try {
    const user = request.user!;
    const body = await request.json();

    const { name } = body;

    // Validate
    if (name !== undefined && (typeof name !== "string" || name.trim().length < 2)) {
      return NextResponse.json(
        { error: "Nama harus minimal 2 karakter" },
        { status: 400 }
      );
    }

    const updateData: Record<string, unknown> = {};
    if (name) updateData.name = name.trim();

    const updatedUser = await prisma.user.update({
      where: { id: user.userId },
      data: updateData,
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
      },
    });

    return NextResponse.json(updatedUser);
  } catch (error) {
    console.error("Update profile error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
});
