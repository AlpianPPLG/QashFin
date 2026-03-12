import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { withAuth, AuthenticatedRequest } from "@/lib/auth-middleware";

// GET /api/savings-mode - Get savings mode settings
export const GET = withAuth(async (request: AuthenticatedRequest) => {
  try {
    const user = request.user!;

    // Get or create savings mode
    let savingsMode = await prisma.savingsMode.findUnique({
      where: { userId: user.userId },
    });

    if (!savingsMode) {
      savingsMode = await prisma.savingsMode.create({
        data: {
          userId: user.userId,
          threshold: 500000,
          dailyAllowance: 50000,
        },
      });
    }

    return NextResponse.json({ data: savingsMode });
  } catch (error) {
    console.error("Get savings mode error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
});

// PATCH /api/savings-mode - Update savings mode settings
export const PATCH = withAuth(async (request: AuthenticatedRequest) => {
  try {
    const user = request.user!;
    const body = await request.json();

    const { threshold, dailyAllowance } = body;

    // Validate
    if (threshold !== undefined && (typeof threshold !== "number" || threshold < 0)) {
      return NextResponse.json(
        { error: "Threshold harus berupa angka positif" },
        { status: 400 }
      );
    }

    if (dailyAllowance !== undefined && (typeof dailyAllowance !== "number" || dailyAllowance < 0)) {
      return NextResponse.json(
        { error: "Daily allowance harus berupa angka positif" },
        { status: 400 }
      );
    }

    const savingsMode = await prisma.savingsMode.upsert({
      where: { userId: user.userId },
      update: {
        ...(threshold !== undefined && { threshold }),
        ...(dailyAllowance !== undefined && { dailyAllowance }),
      },
      create: {
        userId: user.userId,
        threshold: threshold ?? 500000,
        dailyAllowance: dailyAllowance ?? 50000,
      },
    });

    return NextResponse.json({ data: savingsMode });
  } catch (error) {
    console.error("Update savings mode error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
});
