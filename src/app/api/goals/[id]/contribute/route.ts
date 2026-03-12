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

// POST /api/goals/[id]/contribute - Add contribution to financial goal
export const POST = withAuth(async (request: AuthenticatedRequest, context) => {
  try {
    const user = request.user!;
    if (!context) {
      return NextResponse.json({ error: "Context tidak valid" }, { status: 400 });
    }
    const { id } = await context.params;
    const body = await request.json();

    const { amount, note } = body;

    // Validation
    if (!amount || amount <= 0) {
      return NextResponse.json(
        { error: "Jumlah kontribusi harus lebih dari 0" },
        { status: 400 }
      );
    }

    // Find existing goal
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

    if (goal.isCompleted) {
      return NextResponse.json(
        { error: "Target keuangan sudah tercapai" },
        { status: 400 }
      );
    }

    const currentAmount = toNumber(goal.currentAmount);
    const targetAmount = toNumber(goal.targetAmount);
    const newAmount = currentAmount + Math.round(amount);

    // Check if goal will be completed
    const willComplete = newAmount >= targetAmount;

    // Update goal
    const updated = await prisma.financialGoal.update({
      where: { id },
      data: {
        currentAmount: newAmount,
        isCompleted: willComplete,
        completedAt: willComplete ? new Date() : null,
      },
    });

    // Create notification if goal completed
    if (willComplete) {
      await prisma.notification.create({
        data: {
          userId: user.userId,
          type: "GOAL_COMPLETED",
          title: "Target Tercapai! 🎉",
          message: `Selamat! Target "${goal.name}" sebesar Rp ${targetAmount.toLocaleString("id-ID")} telah tercapai!`,
          data: {
            goalId: id,
            goalName: goal.name,
            targetAmount,
          },
        },
      });
    }

    const updatedTargetAmount = toNumber(updated.targetAmount);
    const updatedCurrentAmount = toNumber(updated.currentAmount);
    const progress = updatedTargetAmount > 0 
      ? Math.min(100, Math.round((updatedCurrentAmount / updatedTargetAmount) * 100)) 
      : 0;

    let daysRemaining: number | null = null;
    if (updated.deadline && !updated.isCompleted) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const deadline = new Date(updated.deadline);
      deadline.setHours(0, 0, 0, 0);
      daysRemaining = Math.ceil((deadline.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    }

    return NextResponse.json({
      success: true,
      contribution: {
        amount: Math.round(amount),
        note: note || null,
        date: new Date(),
      },
      goal: {
        ...updated,
        targetAmount: updatedTargetAmount,
        currentAmount: updatedCurrentAmount,
        progress,
        remaining: Math.max(0, updatedTargetAmount - updatedCurrentAmount),
        daysRemaining,
      },
      isCompleted: willComplete,
    });
  } catch (error) {
    console.error("Contribute to goal error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
});
