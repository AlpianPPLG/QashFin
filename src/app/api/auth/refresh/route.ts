import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  verifyRefreshToken,
  generateTokens,
  getRefreshTokenExpiry,
} from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { refreshToken } = body;

    if (!refreshToken) {
      return NextResponse.json(
        { error: "Refresh token tidak ditemukan" },
        { status: 400 }
      );
    }

    // Verify refresh token
    const payload = verifyRefreshToken(refreshToken);
    if (!payload) {
      return NextResponse.json(
        { error: "Refresh token tidak valid atau kadaluarsa" },
        { status: 401 }
      );
    }

    // Check if refresh token exists in database
    const session = await prisma.session.findUnique({
      where: { refreshToken },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
            deletedAt: true,
          },
        },
      },
    });

    if (!session) {
      return NextResponse.json(
        { error: "Session tidak ditemukan" },
        { status: 401 }
      );
    }

    // Check if session is expired
    if (session.expiresAt < new Date()) {
      // Delete expired session
      await prisma.session.delete({
        where: { id: session.id },
      });
      return NextResponse.json(
        { error: "Session kadaluarsa, silakan login kembali" },
        { status: 401 }
      );
    }

    // Check if user is deleted
    if (session.user.deletedAt) {
      return NextResponse.json(
        { error: "Akun tidak ditemukan" },
        { status: 401 }
      );
    }

    // Generate new tokens
    const tokens = generateTokens({
      userId: session.user.id,
      email: session.user.email,
    });

    // Update session with new refresh token
    const userAgent = request.headers.get("user-agent") || undefined;
    const forwardedFor = request.headers.get("x-forwarded-for");
    const ipAddress = forwardedFor?.split(",")[0] || undefined;

    await prisma.session.update({
      where: { id: session.id },
      data: {
        refreshToken: tokens.refreshToken,
        userAgent,
        ipAddress,
        expiresAt: getRefreshTokenExpiry(),
      },
    });

    return NextResponse.json({
      message: "Token berhasil diperbarui",
      ...tokens,
    });
  } catch (error) {
    console.error("Refresh token error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
}
