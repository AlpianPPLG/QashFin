import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { withAuth, AuthenticatedHandler } from "@/lib/auth-middleware";

// GET /api/notifications/[id] - Get single notification
export const GET: AuthenticatedHandler = withAuth(async (request, context) => {
  try {
    const user = request.user!;
    
    if (!context?.params) {
      return NextResponse.json(
        { success: false, error: "Invalid request" },
        { status: 400 }
      );
    }
    
    const params = await context.params;
    const id = params.id as string;

    const notification = await prisma.notification.findFirst({
      where: {
        id,
        userId: user.userId,
      },
    });

    if (!notification) {
      return NextResponse.json(
        { success: false, error: "Notification not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: notification,
    });
  } catch (error) {
    console.error("Error fetching notification:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch notification" },
      { status: 500 }
    );
  }
});

// PATCH /api/notifications/[id] - Mark notification as read/unread
export const PATCH: AuthenticatedHandler = withAuth(async (request, context) => {
  try {
    const user = request.user!;
    
    if (!context?.params) {
      return NextResponse.json(
        { success: false, error: "Invalid request" },
        { status: 400 }
      );
    }
    
    const params = await context.params;
    const id = params.id as string;
    const body = await request.json();

    // Verify ownership
    const notification = await prisma.notification.findFirst({
      where: {
        id,
        userId: user.userId,
      },
    });

    if (!notification) {
      return NextResponse.json(
        { success: false, error: "Notification not found" },
        { status: 404 }
      );
    }

    const updateData: Record<string, unknown> = {};

    if (typeof body.isRead === "boolean") {
      updateData.isRead = body.isRead;
      updateData.readAt = body.isRead ? new Date() : null;
    }

    const updated = await prisma.notification.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json({
      success: true,
      data: updated,
    });
  } catch (error) {
    console.error("Error updating notification:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update notification" },
      { status: 500 }
    );
  }
});

// DELETE /api/notifications/[id] - Delete notification
export const DELETE: AuthenticatedHandler = withAuth(async (request, context) => {
  try {
    const user = request.user!;
    
    if (!context?.params) {
      return NextResponse.json(
        { success: false, error: "Invalid request" },
        { status: 400 }
      );
    }
    
    const params = await context.params;
    const id = params.id as string;

    // Verify ownership
    const notification = await prisma.notification.findFirst({
      where: {
        id,
        userId: user.userId,
      },
    });

    if (!notification) {
      return NextResponse.json(
        { success: false, error: "Notification not found" },
        { status: 404 }
      );
    }

    await prisma.notification.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
      message: "Notification deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting notification:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete notification" },
      { status: 500 }
    );
  }
});
