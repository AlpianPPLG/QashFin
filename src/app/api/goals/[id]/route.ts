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

// GET /api/goals/[id] - Get single financial goal
export const GET = withAuth(async (request: AuthenticatedRequest, context) => {
  try {
    const user = request.user!;
    if (!context) {
      return NextResponse.json({ error: "Context tidak valid" }, { status: 400 });
    }
    const { id } = await context.params;

    const goal = await prisma.financialGoal.findFirst({
      where: {
        id,
        userId: user.userId,
      },
    });

    if (!goal) {
      return NextResponse.json(
        { error: "Target keuangan tidak ditemukan" },
        { status: 404 }
      );
    }

    const targetAmount = toNumber(goal.targetAmount);
    const currentAmount = toNumber(goal.currentAmount);
    const progress = targetAmount > 0 
      ? Math.min(100, Math.round((currentAmount / targetAmount) * 100)) 
      : 0;

    let daysRemaining: number | null = null;
    if (goal.deadline && !goal.isCompleted) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const deadline = new Date(goal.deadline);
      deadline.setHours(0, 0, 0, 0);
      daysRemaining = Math.ceil((deadline.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    }

    return NextResponse.json({
      ...goal,
      targetAmount,
      currentAmount,
      progress,
      remaining: targetAmount - currentAmount,
      daysRemaining,
    });
  } catch (error) {
    console.error("Get goal error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
});

// PATCH /api/goals/[id] - Update financial goal
export const PATCH = withAuth(async (request: AuthenticatedRequest, context) => {
  try {
    const user = request.user!;
    if (!context) {
      return NextResponse.json({ error: "Context tidak valid" }, { status: 400 });
    }
    const { id } = await context.params;
    const body = await request.json();

    // Find existing goal
    const existing = await prisma.financialGoal.findFirst({
      where: {
        id,
        userId: user.userId,
      },
    });

    if (!existing) {
      return NextResponse.json(
        { error: "Target keuangan tidak ditemukan" },
        { status: 404 }
      );
    }

    const { name, targetAmount, currentAmount, deadline, icon, color, isCompleted } = body;

    const updateData: Record<string, unknown> = {};

    if (name !== undefined) {
      if (name.trim().length < 2) {
        return NextResponse.json(
          { error: "Nama target harus minimal 2 karakter" },
          { status: 400 }
        );
      }
      updateData.name = name.trim();
    }

    if (targetAmount !== undefined) {
      if (targetAmount <= 0) {
        return NextResponse.json(
          { error: "Target jumlah harus lebih dari 0" },
          { status: 400 }
        );
      }
      updateData.targetAmount = Math.round(targetAmount);
    }

    if (currentAmount !== undefined) {
      if (currentAmount < 0) {
        return NextResponse.json(
          { error: "Jumlah saat ini tidak boleh negatif" },
          { status: 400 }
        );
      }
      updateData.currentAmount = Math.round(currentAmount);
    }

    if (deadline !== undefined) {
      updateData.deadline = deadline ? new Date(deadline) : null;
    }

    if (icon !== undefined) {
      updateData.icon = icon;
    }

    if (color !== undefined) {
      updateData.color = color;
    }

    if (isCompleted !== undefined) {
      updateData.isCompleted = Boolean(isCompleted);
      if (isCompleted && !existing.isCompleted) {
        updateData.completedAt = new Date();
      } else if (!isCompleted && existing.isCompleted) {
        updateData.completedAt = null;
      }
    }

    const updated = await prisma.financialGoal.update({
      where: { id },
      data: updateData,
    });

    const updatedTargetAmount = toNumber(updated.targetAmount);
    const updatedCurrentAmount = toNumber(updated.currentAmount);
    const progress = updatedTargetAmount > 0 
      ? Math.min(100, Math.round((updatedCurrentAmount / updatedTargetAmount) * 100)) 
      : 0;

    // Auto-complete if current >= target
    if (!updated.isCompleted && updatedCurrentAmount >= updatedTargetAmount) {
      await prisma.financialGoal.update({
        where: { id },
        data: {
          isCompleted: true,
          completedAt: new Date(),
        },
      });
      updated.isCompleted = true;
      updated.completedAt = new Date();
    }

    let daysRemaining: number | null = null;
    if (updated.deadline && !updated.isCompleted) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const deadline = new Date(updated.deadline);
      deadline.setHours(0, 0, 0, 0);
      daysRemaining = Math.ceil((deadline.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    }

    return NextResponse.json({
      ...updated,
      targetAmount: updatedTargetAmount,
      currentAmount: updatedCurrentAmount,
      progress,
      remaining: updatedTargetAmount - updatedCurrentAmount,
      daysRemaining,
    });
  } catch (error) {
    console.error("Update goal error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
});

// DELETE /api/goals/[id] - Delete financial goal
export const DELETE = withAuth(async (request: AuthenticatedRequest, context) => {
  try {
    const user = request.user!;
    if (!context) {
      return NextResponse.json({ error: "Context tidak valid" }, { status: 400 });
    }
    const { id } = await context.params;

    // Find existing goal
    const existing = await prisma.financialGoal.findFirst({
      where: {
        id,
        userId: user.userId,
      },
    });

    if (!existing) {
      return NextResponse.json(
        { error: "Target keuangan tidak ditemukan" },
        { status: 404 }
      );
    }

    await prisma.financialGoal.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete goal error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
});
