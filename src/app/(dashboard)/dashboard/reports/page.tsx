"use client";

import { useEffect, useState, useCallback } from "react";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  ArrowUp,
  ArrowDown,
  Download,
  Calendar,
  TrendingUp,
  TrendingDown,
  Wallet,
  Target,
  Lightbulb,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

// Types
interface MonthlyReport {
  period: {
    year: number;
    month: number;
    monthName: string;
  };
  summary: {
    totalIncome: number;
    totalExpense: number;
    balance: number;
    savingsRate: number;
    transactionCount: number;
    averageDailyExpense: number;
  };
  comparison: {
    incomeChange: number;
    expenseChange: number;
  };
  categoryBreakdown: Array<{
    categoryId: string;
    categoryName: string;
    type: "INCOME" | "EXPENSE";
    total: number;
    percentage: number;
    transactionCount: number;
  }>;
  dailySpending: Array<{
    date: string;
    dayName: string;
    amount: number;
  }>;
  budgetSummary: Array<{
    categoryId: string;
    categoryName: string;
    budgetAmount: number;
    spent: number;
    remaining: number;
    usagePercentage: number;
    status: "normal" | "warning" | "overbudget";
  }>;
  topExpenses: Array<{
    id: string;
    description: string | null;
    amount: number;
    date: string;
    categoryName: string;
  }>;
  insights: string[];
}

// Color palette
const EXPENSE_COLORS = [
  "#ef4444", "#f97316", "#eab308", "#22c55e", "#14b8a6",
  "#06b6d4", "#3b82f6", "#8b5cf6", "#ec4899", "#f43f5e",
];

const INCOME_COLORS = [
  "#22c55e", "#10b981", "#14b8a6", "#06b6d4", "#0ea5e9",
];

// Helper functions
function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function ReportsPage() {
  const [report, setReport] = useState<MonthlyReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [year, setYear] = useState(new Date().getFullYear());
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [exporting, setExporting] = useState(false);

  const fetchReport = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/reports/monthly?year=${year}&month=${month}`);
      if (res.ok) {
        const data = await res.json();
        setReport(data);
      }
    } catch (error) {
      console.error("Error fetching report:", error);
    } finally {
      setLoading(false);
    }
  }, [year, month]);

  useEffect(() => {
    fetchReport();
  }, [fetchReport]);

  const handlePrevMonth = () => {
    if (month === 1) {
      setMonth(12);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
  };

  const handleNextMonth = () => {
    const now = new Date();
    const isCurrentMonth = year === now.getFullYear() && month === now.getMonth() + 1;
    if (isCurrentMonth) return;

    if (month === 12) {
      setMonth(1);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
  };

  const handleExport = async () => {
    try {
      setExporting(true);
      const res = await fetch(`/api/export/report?year=${year}&month=${month}`);
      if (res.ok) {
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `laporan_${year}_${month.toString().padStart(2, "0")}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      }
    } catch (error) {
      console.error("Export error:", error);
    } finally {
      setExporting(false);
    }
  };

  const years = Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - i);
  const months = Array.from({ length: 12 }, (_, i) => ({
    value: i + 1,
    label: format(new Date(2024, i, 1), "MMMM", { locale: id }),
  }));

  const isCurrentMonth = year === new Date().getFullYear() && month === new Date().getMonth() + 1;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-100">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="text-center py-12">
        <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-semibold">Tidak Ada Data</h3>
        <p className="text-muted-foreground">Belum ada transaksi di periode ini</p>
      </div>
    );
  }

  const expenseCategories = report.categoryBreakdown.filter(c => c.type === "EXPENSE");
  const incomeCategories = report.categoryBreakdown.filter(c => c.type === "INCOME");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Laporan Bulanan</h1>
          <p className="text-muted-foreground">
            Analisis keuangan Anda periode {report.period.monthName}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={handlePrevMonth}>
            <ChevronLeft className="h-4 w-4" />
          </Button>

          <Select value={month.toString()} onValueChange={(v) => { if (v) setMonth(parseInt(v)); }}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {months.map((m) => (
                <SelectItem key={m.value} value={m.value.toString()}>
                  {m.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={year.toString()} onValueChange={(v) => { if (v) setYear(parseInt(v)); }}>
            <SelectTrigger className="w-24">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {years.map((y) => (
                <SelectItem key={y} value={y.toString()}>
                  {y}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button variant="outline" size="icon" onClick={handleNextMonth} disabled={isCurrentMonth}>
            <ChevronRight className="h-4 w-4" />
          </Button>

          <Button onClick={handleExport} disabled={exporting}>
            <Download className="h-4 w-4 mr-2" />
            {exporting ? "Mengekspor..." : "Export CSV"}
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-2">
              <ArrowUp className="h-4 w-4 text-green-500" />
              Pemasukan
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-600">
              {formatCurrency(report.summary.totalIncome)}
            </p>
            {report.comparison.incomeChange !== 0 && (
              <p className={`text-sm flex items-center gap-1 ${
                report.comparison.incomeChange > 0 ? "text-green-500" : "text-red-500"
              }`}>
                {report.comparison.incomeChange > 0 ? (
                  <TrendingUp className="h-3 w-3" />
                ) : (
                  <TrendingDown className="h-3 w-3" />
                )}
                {Math.abs(report.comparison.incomeChange).toFixed(1)}% dari bulan lalu
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-2">
              <ArrowDown className="h-4 w-4 text-red-500" />
              Pengeluaran
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-red-600">
              {formatCurrency(report.summary.totalExpense)}
            </p>
            {report.comparison.expenseChange !== 0 && (
              <p className={`text-sm flex items-center gap-1 ${
                report.comparison.expenseChange < 0 ? "text-green-500" : "text-red-500"
              }`}>
                {report.comparison.expenseChange > 0 ? (
                  <TrendingUp className="h-3 w-3" />
                ) : (
                  <TrendingDown className="h-3 w-3" />
                )}
                {Math.abs(report.comparison.expenseChange).toFixed(1)}% dari bulan lalu
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-2">
              <Wallet className="h-4 w-4" />
              Saldo
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className={`text-2xl font-bold ${
              report.summary.balance >= 0 ? "text-green-600" : "text-red-600"
            }`}>
              {formatCurrency(report.summary.balance)}
            </p>
            <p className="text-sm text-muted-foreground">
              {report.summary.transactionCount} transaksi
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-2">
              <Target className="h-4 w-4" />
              Tingkat Tabungan
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className={`text-2xl font-bold ${
              report.summary.savingsRate >= 20 ? "text-green-600" : 
              report.summary.savingsRate >= 0 ? "text-yellow-600" : "text-red-600"
            }`}>
              {report.summary.savingsRate.toFixed(1)}%
            </p>
            <p className="text-sm text-muted-foreground">
              Rata-rata {formatCurrency(report.summary.averageDailyExpense)}/hari
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Expense Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Breakdown Pengeluaran</CardTitle>
            <CardDescription>Distribusi pengeluaran per kategori</CardDescription>
          </CardHeader>
          <CardContent>
            {expenseCategories.length > 0 ? (
              <div className="flex flex-col lg:flex-row items-center gap-6">
                <div className="w-full lg:w-1/2">
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie
                        data={expenseCategories}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={90}
                        dataKey="total"
                        nameKey="categoryName"
                        label={(props) => 
                          `${props.name ?? ''} ${((props.percent ?? 0) * 100).toFixed(0)}%`
                        }
                        labelLine={false}
                      >
                        {expenseCategories.map((_, index) => (
                          <Cell key={index} fill={EXPENSE_COLORS[index % EXPENSE_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="w-full lg:w-1/2 space-y-2">
                  {expenseCategories.slice(0, 5).map((cat, idx) => (
                    <div key={cat.categoryId} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: EXPENSE_COLORS[idx % EXPENSE_COLORS.length] }}
                        />
                        <span className="text-sm">{cat.categoryName}</span>
                      </div>
                      <span className="text-sm font-medium">
                        {formatCurrency(cat.total)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                Tidak ada pengeluaran di periode ini
              </div>
            )}
          </CardContent>
        </Card>

        {/* Income Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Breakdown Pemasukan</CardTitle>
            <CardDescription>Distribusi pemasukan per kategori</CardDescription>
          </CardHeader>
          <CardContent>
            {incomeCategories.length > 0 ? (
              <div className="flex flex-col lg:flex-row items-center gap-6">
                <div className="w-full lg:w-1/2">
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie
                        data={incomeCategories}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={90}
                        dataKey="total"
                        nameKey="categoryName"
                        label={(props) => 
                          `${props.name ?? ''} ${((props.percent ?? 0) * 100).toFixed(0)}%`
                        }
                        labelLine={false}
                      >
                        {incomeCategories.map((_, index) => (
                          <Cell key={index} fill={INCOME_COLORS[index % INCOME_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="w-full lg:w-1/2 space-y-2">
                  {incomeCategories.map((cat, idx) => (
                    <div key={cat.categoryId} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: INCOME_COLORS[idx % INCOME_COLORS.length] }}
                        />
                        <span className="text-sm">{cat.categoryName}</span>
                      </div>
                      <span className="text-sm font-medium">
                        {formatCurrency(cat.total)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                Tidak ada pemasukan di periode ini
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Daily Spending Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Pengeluaran Harian</CardTitle>
          <CardDescription>Pola pengeluaran sepanjang bulan</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={report.dailySpending}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="date" 
                tickFormatter={(value) => {
                  const d = new Date(value);
                  return d.getDate().toString();
                }}
                fontSize={12}
              />
              <YAxis 
                tickFormatter={(value) => `${(value / 1000)}k`}
                fontSize={12}
              />
              <Tooltip 
                formatter={(value) => formatCurrency(Number(value))}
                labelFormatter={(label) => {
                  const d = new Date(label);
                  return format(d, "EEEE, d MMMM", { locale: id });
                }}
              />
              <Bar dataKey="amount" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Budget Summary */}
      {report.budgetSummary.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Status Budget</CardTitle>
            <CardDescription>Realisasi budget per kategori</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {report.budgetSummary.map((budget) => (
                <div key={budget.categoryId} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{budget.categoryName}</span>
                      <Badge
                        variant={
                          budget.status === "overbudget" ? "destructive" :
                          budget.status === "warning" ? "secondary" : "default"
                        }
                      >
                        {budget.status === "overbudget" ? "Melebihi" :
                         budget.status === "warning" ? "Hampir Habis" : "Normal"}
                      </Badge>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {formatCurrency(budget.spent)} / {formatCurrency(budget.budgetAmount)}
                    </span>
                  </div>
                  <Progress 
                    value={Math.min(budget.usagePercentage, 100)} 
                    className={
                      budget.status === "overbudget" ? "[&>div]:bg-red-500" :
                      budget.status === "warning" ? "[&>div]:bg-yellow-500" : ""
                    }
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Top Expenses & Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Expenses */}
        <Card>
          <CardHeader>
            <CardTitle>Pengeluaran Terbesar</CardTitle>
            <CardDescription>5 transaksi pengeluaran terbesar</CardDescription>
          </CardHeader>
          <CardContent>
            {report.topExpenses.length > 0 ? (
              <div className="space-y-3">
                {report.topExpenses.map((expense, idx) => (
                  <div key={expense.id} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                    <div className="shrink-0 w-8 h-8 rounded-full bg-red-100 text-red-600 flex items-center justify-center font-bold">
                      {idx + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">
                        {expense.description || expense.categoryName}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {expense.categoryName} • {format(new Date(expense.date), "d MMM", { locale: id })}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-red-600">
                        {formatCurrency(expense.amount)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                Tidak ada pengeluaran di periode ini
              </div>
            )}
          </CardContent>
        </Card>

        {/* Insights */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-yellow-500" />
              Insight & Rekomendasi
            </CardTitle>
            <CardDescription>Analisis otomatis keuangan Anda</CardDescription>
          </CardHeader>
          <CardContent>
            {report.insights.length > 0 ? (
              <div className="space-y-3">
                {report.insights.map((insight, idx) => (
                  <div key={idx} className="flex gap-3 p-3 bg-muted/50 rounded-lg">
                    <div className="shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-medium">
                      {idx + 1}
                    </div>
                    <p className="text-sm">{insight}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                Belum cukup data untuk memberikan insight
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
