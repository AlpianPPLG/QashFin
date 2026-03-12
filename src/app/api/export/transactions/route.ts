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

// Format date for CSV
function formatDate(date: Date): string {
  return date.toLocaleDateString("id-ID", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
}

// Escape CSV value
function escapeCSV(value: string | null | undefined): string {
  if (!value) return "";
  // If contains comma, newline, or quote, wrap in quotes and escape quotes
  if (value.includes(",") || value.includes("\n") || value.includes('"')) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

// GET /api/export/transactions - Export transactions to CSV
export const GET = withAuth(async (request: AuthenticatedRequest) => {
  try {
    const user = request.user!;
    const { searchParams } = new URL(request.url);

    // Parse filters
    const startDate = searchParams.get("startDate");
    const endDate = searchParams.get("endDate");
    const type = searchParams.get("type");

    // Build where clause
    const where: Record<string, unknown> = {
      userId: user.userId,
    };

    if (startDate && endDate) {
      where.date = {
        gte: new Date(startDate),
        lte: new Date(endDate),
      };
    }

    if (type && (type === "INCOME" || type === "EXPENSE")) {
      where.type = type;
    }

    // Fetch transactions
    const transactions = await prisma.transaction.findMany({
      where,
      include: {
        category: {
          select: {
            name: true,
            type: true,
          },
        },
      },
      orderBy: { date: "desc" },
    });

    // Build CSV content
    const headers = ["Tanggal", "Tipe", "Kategori", "Jumlah", "Deskripsi"];
    const rows = transactions.map((t: typeof transactions[number]) => [
      formatDate(new Date(t.date)),
      t.type === "INCOME" ? "Pemasukan" : "Pengeluaran",
      t.category.name,
      toNumber(t.amount).toString(),
      escapeCSV(t.description),
    ]);

    // Create CSV string
    const csvContent = [
      headers.join(","),
      ...rows.map((row: string[]) => row.join(",")),
    ].join("\n");

    // Add BOM for Excel compatibility with UTF-8
    const bom = "\ufeff";
    const csvWithBom = bom + csvContent;

    // Return as downloadable file
    return new NextResponse(csvWithBom, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="transaksi_${new Date().toISOString().split("T")[0]}.csv"`,
      },
    });
  } catch (error) {
    console.error("Export transactions error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
});
