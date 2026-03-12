import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { withAuth, AuthenticatedRequest } from "@/lib/auth-middleware";

// POST /api/savings-mode/toggle - Toggle savings mode
export const POST = withAuth(async (request: AuthenticatedRequest) => {
  try {
    const user = request.user!;

    // Get current savings mode
    let savingsMode = await prisma.savingsMode.findUnique({
      where: { userId: user.userId },
    });

    if (!savingsMode) {
      // Create and activate
      savingsMode = await prisma.savingsMode.create({
        data: {
          userId: user.userId,
          isActive: true,
          activatedAt: new Date(),
          threshold: 500000,
          dailyAllowance: 50000,
        },
      });
    } else {
      // Toggle
      savingsMode = await prisma.savingsMode.update({
        where: { userId: user.userId },
        data: {
          isActive: !savingsMode.isActive,
          activatedAt: savingsMode.isActive ? null : new Date(),
        },
      });
    }

    return NextResponse.json({ 
      data: savingsMode,
      message: savingsMode.isActive ? "Mode Hemat diaktifkan" : "Mode Hemat dinonaktifkan"
    });
  } catch (error) {
    console.error("Toggle savings mode error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
});
