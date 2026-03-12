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

// GET /api/export/report - Export monthly report as CSV
export const GET = withAuth(async (request: AuthenticatedRequest) => {
  try {
    const user = request.user!;
    const { searchParams } = new URL(request.url);

    const year = parseInt(searchParams.get("year") || new Date().getFullYear().toString());
    const month = parseInt(searchParams.get("month") || (new Date().getMonth() + 1).toString());

    // Get month boundaries
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0, 23, 59, 59, 999);
    
    const monthName = startDate.toLocaleDateString("id-ID", { month: "long", year: "numeric" });

    // Fetch transactions
    const transactions = await prisma.transaction.findMany({
      where: {
        userId: user.userId,
        date: { gte: startDate, lte: endDate },
      },
      include: {
        category: {
          select: { name: true, type: true },
        },
      },
      orderBy: { date: "desc" },
    });

    // Calculate summary
    const totalIncome = transactions
      .filter((t: { type: string }) => t.type === "INCOME")
      .reduce((sum: number, t: { amount: unknown }) => sum + toNumber(t.amount), 0);
    
    const totalExpense = transactions
      .filter((t: { type: string }) => t.type === "EXPENSE")
      .reduce((sum: number, t: { amount: unknown }) => sum + toNumber(t.amount), 0);

    // Category breakdown
    const categoryMap = new Map<string, { name: string; type: string; total: number }>();
    transactions.forEach((t: { categoryId: string; type: string; amount: unknown; category: { name: string } }) => {
      const key = t.categoryId;
      const existing = categoryMap.get(key);
      if (existing) {
        existing.total += toNumber(t.amount);
      } else {
        categoryMap.set(key, {
          name: t.category.name,
          type: t.type,
          total: toNumber(t.amount),
        });
      }
    });

    // Build CSV sections
    const sections: string[] = [];
    const bom = "\ufeff";

    // Section 1: Summary
    sections.push(
      "LAPORAN KEUANGAN BULANAN",
      `Periode: ${monthName}`,
      "",
      "RINGKASAN",
      `Total Pemasukan,${totalIncome}`,
      `Total Pengeluaran,${totalExpense}`,
      `Saldo,${totalIncome - totalExpense}`,
      `Tingkat Tabungan,${totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome * 100).toFixed(1) : 0}%`,
      `Jumlah Transaksi,${transactions.length}`,
      ""
    );

    // Section 2: Category Breakdown
    sections.push("BREAKDOWN KATEGORI");
    sections.push("Kategori,Tipe,Total,Persentase");
    
    const incomeCategories = Array.from(categoryMap.values())
      .filter(c => c.type === "INCOME")
      .sort((a, b) => b.total - a.total);
    
    const expenseCategories = Array.from(categoryMap.values())
      .filter(c => c.type === "EXPENSE")
      .sort((a, b) => b.total - a.total);

    incomeCategories.forEach(cat => {
      const pct = totalIncome > 0 ? ((cat.total / totalIncome) * 100).toFixed(1) : "0";
      sections.push(`${cat.name},Pemasukan,${cat.total},${pct}%`);
    });

    expenseCategories.forEach(cat => {
      const pct = totalExpense > 0 ? ((cat.total / totalExpense) * 100).toFixed(1) : "0";
      sections.push(`${cat.name},Pengeluaran,${cat.total},${pct}%`);
    });

    sections.push("");

    // Section 3: Detail Transactions
    sections.push("DETAIL TRANSAKSI");
    sections.push("Tanggal,Tipe,Kategori,Jumlah,Deskripsi");
    
    transactions.forEach((t: { date: Date; type: string; description: string | null; amount: unknown; category: { name: string } }) => {
      const date = new Date(t.date).toLocaleDateString("id-ID");
      const type = t.type === "INCOME" ? "Pemasukan" : "Pengeluaran";
      const desc = t.description?.replace(/,/g, ";").replace(/\n/g, " ") || "";
      sections.push(`${date},${type},${t.category.name},${toNumber(t.amount)},${desc}`);
    });

    const csvContent = bom + sections.join("\n");

    return new NextResponse(csvContent, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="laporan_${year}_${month.toString().padStart(2, "0")}.csv"`,
      },
    });
  } catch (error) {
    console.error("Export report error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
});
