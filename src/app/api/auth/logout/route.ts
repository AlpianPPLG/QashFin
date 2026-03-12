import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { extractBearerToken, verifyAccessToken } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const { refreshToken, logoutAll } = body;

    // Get user from access token
    const authHeader = request.headers.get("authorization");
    const accessToken = extractBearerToken(authHeader);

    if (!accessToken) {
      return NextResponse.json(
        { error: "Token tidak ditemukan" },
        { status: 401 }
      );
    }

    const payload = verifyAccessToken(accessToken);
    if (!payload) {
      return NextResponse.json(
        { error: "Token tidak valid" },
        { status: 401 }
      );
    }

    if (logoutAll) {
      // Logout from all devices - delete all sessions for this user
      await prisma.session.deleteMany({
        where: { userId: payload.userId },
      });

      return NextResponse.json({
        message: "Logout dari semua perangkat berhasil",
      });
    }

    if (refreshToken) {
      // Logout from current session only
      await prisma.session.deleteMany({
        where: {
          userId: payload.userId,
          refreshToken,
        },
      });
    } else {
      // If no refresh token provided, try to delete the most recent session
      const latestSession = await prisma.session.findFirst({
        where: { userId: payload.userId },
        orderBy: { createdAt: "desc" },
      });

      if (latestSession) {
        await prisma.session.delete({
          where: { id: latestSession.id },
        });
      }
    }

    return NextResponse.json({
      message: "Logout berhasil",
    });
  } catch (error) {
    console.error("Logout error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
}
