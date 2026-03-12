import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { withAuth, AuthenticatedRequest } from "@/lib/auth-middleware";

// Helper to convert any number type to plain number
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const toNumber = (value: unknown): number => {
  if (typeof value === "number") return value;
  if (typeof value === "object" && value !== null && "toNumber" in value) {
    return (value as { toNumber: () => number }).toNumber();
  }
  return Number(value) || 0;
};

// Calculate next due date based on frequency
function calculateNextDueDate(currentDate: Date, frequency: string): Date {
  const next = new Date(currentDate);
  
  switch (frequency) {
    case "DAILY":
      next.setDate(next.getDate() + 1);
      break;
    case "WEEKLY":
      next.setDate(next.getDate() + 7);
      break;
    case "MONTHLY":
      next.setMonth(next.getMonth() + 1);
      break;
    case "YEARLY":
      next.setFullYear(next.getFullYear() + 1);
      break;
  }
  
  return next;
}

// POST /api/recurring/process - Process due recurring transactions
export const POST = withAuth(async (request: AuthenticatedRequest) => {
  try {
    const user = request.user!;
    const today = new Date();
    today.setHours(23, 59, 59, 999);

    // Find all due recurring transactions
    const dueTransactions = await prisma.recurringTransaction.findMany({
      where: {
        userId: user.userId,
        isActive: true,
        nextDueDate: {
          lte: today,
        },
        OR: [
          { endDate: null },
          { endDate: { gte: new Date() } },
        ],
      },
      include: {
        category: true,
      },
    });

    const created: string[] = [];
    const errors: string[] = [];

    for (const recurring of dueTransactions) {
      try {
        // Create actual transaction
        await prisma.transaction.create({
          data: {
            userId: user.userId,
            categoryId: recurring.categoryId,
            amount: recurring.amount,
            type: recurring.type,
            description: `${recurring.name} (Otomatis)`,
            date: recurring.nextDueDate,
            isNonEssential: false,
          },
        });

        // Calculate next due date
        const nextDue = calculateNextDueDate(recurring.nextDueDate, recurring.frequency);

        // Check if end date is reached
        const shouldDeactivate = recurring.endDate && nextDue > recurring.endDate;

        // Update recurring transaction
        await prisma.recurringTransaction.update({
          where: { id: recurring.id },
          data: {
            nextDueDate: nextDue,
            isActive: !shouldDeactivate,
          },
        });

        created.push(recurring.name);
      } catch (err) {
        console.error(`Error processing recurring ${recurring.id}:`, err);
        errors.push(recurring.name);
      }
    }

    return NextResponse.json({
      processed: created.length,
      created,
      errors,
      message: created.length > 0 
        ? `${created.length} transaksi berulang diproses`
        : "Tidak ada transaksi yang perlu diproses",
    });
  } catch (error) {
    console.error("Process recurring transactions error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
});
