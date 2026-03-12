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

// GET /api/goals - Get all financial goals
export const GET = withAuth(async (request: AuthenticatedRequest) => {
  try {
    const user = request.user!;
    const { searchParams } = new URL(request.url);
    
    const status = searchParams.get("status"); // "active" | "completed" | "all"

    const where: Record<string, unknown> = {
      userId: user.userId,
    };

    if (status === "active") {
      where.isCompleted = false;
    } else if (status === "completed") {
      where.isCompleted = true;
    }

    const goals = await prisma.financialGoal.findMany({
      where,
      orderBy: [
        { isCompleted: "asc" },
        { deadline: "asc" },
        { createdAt: "desc" },
      ],
    });

    // Calculate progress for each goal
    const goalsWithProgress = goals.map((goal) => {
      const targetAmount = toNumber(goal.targetAmount);
      const currentAmount = toNumber(goal.currentAmount);
      const progress = targetAmount > 0 
        ? Math.min(100, Math.round((currentAmount / targetAmount) * 100)) 
        : 0;
      
      // Calculate days remaining
      let daysRemaining: number | null = null;
      if (goal.deadline && !goal.isCompleted) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const deadline = new Date(goal.deadline);
        deadline.setHours(0, 0, 0, 0);
        daysRemaining = Math.ceil((deadline.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
      }

      return {
        ...goal,
        targetAmount,
        currentAmount,
        progress,
        remaining: targetAmount - currentAmount,
        daysRemaining,
      };
    });

    // Calculate summary
    const activeGoals = goalsWithProgress.filter(g => !g.isCompleted);
    const completedGoals = goalsWithProgress.filter(g => g.isCompleted);
    
    const totalTarget = activeGoals.reduce((sum, g) => sum + g.targetAmount, 0);
    const totalSaved = activeGoals.reduce((sum, g) => sum + g.currentAmount, 0);

    return NextResponse.json({
      data: goalsWithProgress,
      summary: {
        totalGoals: goals.length,
        activeGoals: activeGoals.length,
        completedGoals: completedGoals.length,
        totalTarget,
        totalSaved,
        overallProgress: totalTarget > 0 
          ? Math.round((totalSaved / totalTarget) * 100) 
          : 0,
      },
    });
  } catch (error) {
    console.error("Get goals error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
});

// POST /api/goals - Create new financial goal
export const POST = withAuth(async (request: AuthenticatedRequest) => {
  try {
    const user = request.user!;
    const body = await request.json();

    const { name, targetAmount, deadline, icon, color } = body;

    // Validation
    if (!name || name.trim().length < 2) {
      return NextResponse.json(
        { error: "Nama target harus minimal 2 karakter" },
        { status: 400 }
      );
    }

    if (!targetAmount || targetAmount <= 0) {
      return NextResponse.json(
        { error: "Target jumlah harus lebih dari 0" },
        { status: 400 }
      );
    }

    if (deadline) {
      const deadlineDate = new Date(deadline);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (deadlineDate < today) {
        return NextResponse.json(
          { error: "Deadline tidak boleh di masa lalu" },
          { status: 400 }
        );
      }
    }

    const goal = await prisma.financialGoal.create({
      data: {
        userId: user.userId,
        name: name.trim(),
        targetAmount: Math.round(targetAmount),
        deadline: deadline ? new Date(deadline) : null,
        icon: icon || "🎯",
        color: color || "#10b981",
      },
    });

    return NextResponse.json({
      ...goal,
      targetAmount: toNumber(goal.targetAmount),
      currentAmount: toNumber(goal.currentAmount),
      progress: 0,
      remaining: toNumber(goal.targetAmount),
      daysRemaining: goal.deadline 
        ? Math.ceil((new Date(goal.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
        : null,
    }, { status: 201 });
  } catch (error) {
    console.error("Create goal error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
});
