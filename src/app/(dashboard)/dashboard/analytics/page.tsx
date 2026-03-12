"use client";

import { useState } from "react";
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  PieChart,
  AlertTriangle,
  Loader2,
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAnalytics } from "@/features/analytics";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart as RePieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
} from "recharts";

// Format currency to IDR
function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

// Compact currency format
function formatCompact(amount: number): string {
  if (amount >= 1000000) {
    return `${(amount / 1000000).toFixed(1)}jt`;
  }
  if (amount >= 1000) {
    return `${(amount / 1000).toFixed(0)}rb`;
  }
  return amount.toString();
}

export default function AnalyticsPage() {
  const [period, setPeriod] = useState<"week" | "month" | "quarter" | "year">("month");
  const { summary, categoryBreakdown, trends, nonEssentialRecap, isLoading, error, refetch } = useAnalytics({ period });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-100">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
        <p className="text-red-500">{error}</p>
        <Button onClick={refetch} className="mt-4">
          Coba Lagi
        </Button>
      </div>
    );
  }

  // Prepare pie chart colors
  const COLORS = ["#0ea5e9", "#22c55e", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899", "#06b6d4", "#84cc16"];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <BarChart3 className="h-7 w-7 text-primary" />
            Analitik Keuangan
          </h1>
          <p className="text-muted-foreground">
            Analisis dan visualisasi pola keuangan Anda
          </p>
        </div>
        <Select value={period} onValueChange={(v) => setPeriod(v as typeof period)}>
          <SelectTrigger className="w-37.5">
            <SelectValue placeholder="Periode" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="week">7 Hari</SelectItem>
            <SelectItem value="month">30 Hari</SelectItem>
            <SelectItem value="quarter">3 Bulan</SelectItem>
            <SelectItem value="year">1 Tahun</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription>Total Pemasukan</CardDescription>
            <ArrowUpRight className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-600">
              {formatCurrency(summary?.totalIncome || 0)}
            </p>
            <p className="text-xs text-muted-foreground">
              {summary?.transactionCount || 0} transaksi
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription>Total Pengeluaran</CardDescription>
            <ArrowDownRight className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-red-600">
              {formatCurrency(summary?.totalExpense || 0)}
            </p>
            <p className="text-xs text-muted-foreground">
              Rata-rata {formatCurrency(summary?.averageExpensePerDay || 0)}/hari
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription>Savings Rate</CardDescription>
            <Wallet className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <p className={`text-2xl font-bold ${(summary?.savingsRate || 0) >= 20 ? "text-green-600" : "text-orange-600"}`}>
              {summary?.savingsRate || 0}%
            </p>
            <p className="text-xs text-muted-foreground">
              {(summary?.savingsRate || 0) >= 20 ? "Bagus! Target 20% tercapai" : "Target: minimal 20%"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription>Budget Terpakai</CardDescription>
            <PieChart className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <p className={`text-2xl font-bold ${
              (summary?.budgetUsage || 0) >= 100 ? "text-red-600" : 
              (summary?.budgetUsage || 0) >= 80 ? "text-orange-600" : "text-green-600"
            }`}>
              {summary?.budgetUsage || 0}%
            </p>
            <p className="text-xs text-muted-foreground">
              dari total budget bulanan
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Trend Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Tren Pemasukan & Pengeluaran
            </CardTitle>
            <CardDescription>
              Perbandingan income vs expense over time
            </CardDescription>
          </CardHeader>
          <CardContent>
            {trends.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={trends}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="date" 
                    tick={{ fontSize: 12 }}
                    tickFormatter={(value) => {
                      const date = new Date(value);
                      return `${date.getDate()}/${date.getMonth() + 1}`;
                    }}
                  />
                  <YAxis 
                    tick={{ fontSize: 12 }}
                    tickFormatter={(value) => formatCompact(value)}
                  />
                  <Tooltip 
                    formatter={(value) => formatCurrency(Number(value))}
                    labelFormatter={(label) => {
                      const date = new Date(String(label));
                      return date.toLocaleDateString("id-ID");
                    }}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="income" 
                    name="Pemasukan"
                    stroke="#22c55e" 
                    strokeWidth={2}
                    dot={{ fill: "#22c55e" }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="expense" 
                    name="Pengeluaran"
                    stroke="#ef4444" 
                    strokeWidth={2}
                    dot={{ fill: "#ef4444" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-75 text-muted-foreground">
                Belum ada data untuk ditampilkan
              </div>
            )}
          </CardContent>
        </Card>

        {/* Category Breakdown Pie */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="h-5 w-5" />
              Pengeluaran per Kategori
            </CardTitle>
            <CardDescription>
              Distribusi pengeluaran berdasarkan kategori
            </CardDescription>
          </CardHeader>
          <CardContent>
            {categoryBreakdown.length > 0 ? (
              <div className="flex items-center gap-4">
                <ResponsiveContainer width="50%" height={250}>
                  <RePieChart>
                    <Pie
                      data={categoryBreakdown}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={90}
                      paddingAngle={2}
                      dataKey="total"
                      nameKey="categoryName"
                    >
                      {categoryBreakdown.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                  </RePieChart>
                </ResponsiveContainer>
                <div className="flex-1 space-y-2 max-h-62.5 overflow-y-auto">
                  {categoryBreakdown.slice(0, 6).map((cat, index) => (
                    <div key={cat.categoryId} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: COLORS[index % COLORS.length] }}
                        />
                        <span>{cat.categoryIcon} {cat.categoryName}</span>
                      </div>
                      <span className="font-medium">{cat.percentage}%</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-62.5 text-muted-foreground">
                Belum ada data untuk ditampilkan
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Category Bar Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Detail Pengeluaran per Kategori</CardTitle>
          <CardDescription>
            Jumlah pengeluaran berdasarkan kategori
          </CardDescription>
        </CardHeader>
        <CardContent>
          {categoryBreakdown.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={categoryBreakdown} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  type="number" 
                  tickFormatter={(value) => formatCompact(value)}
                />
                <YAxis 
                  type="category" 
                  dataKey="categoryName" 
                  tick={{ fontSize: 12 }}
                  width={100}
                  tickFormatter={(value) => {
                    const cat = categoryBreakdown.find(c => c.categoryName === value);
                    return `${cat?.categoryIcon || ""} ${value}`;
                  }}
                />
                <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                <Bar 
                  dataKey="total" 
                  fill="#0ea5e9" 
                  radius={[0, 4, 4, 0]}
                  name="Total"
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-75 text-muted-foreground">
              Belum ada data untuk ditampilkan
            </div>
          )}
        </CardContent>
      </Card>

      {/* Non-Essential Recap */}
      {nonEssentialRecap && (
        <Card className={nonEssentialRecap.percentageOfExpense > 50 ? "border-orange-500" : ""}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingDown className="h-5 w-5" />
              Rekap Pengeluaran Non-Esensial
            </CardTitle>
            <CardDescription>
              Pengeluaran yang bisa dikurangi untuk menghemat lebih banyak
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <p className="text-sm text-muted-foreground">Total Non-Esensial</p>
                <p className="text-2xl font-bold text-orange-600">
                  {formatCurrency(nonEssentialRecap.totalNonEssential)}
                </p>
                <p className="text-sm text-muted-foreground">
                  {nonEssentialRecap.percentageOfExpense}% dari total pengeluaran
                </p>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <p className="text-sm text-muted-foreground mb-2">Top Kategori Non-Esensial</p>
                <div className="space-y-1">
                  {nonEssentialRecap.topCategories.slice(0, 3).map((cat, i) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span>{cat.categoryIcon} {cat.categoryName}</span>
                      <span className="font-medium">{formatCurrency(cat.total)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {nonEssentialRecap.suggestions.length > 0 && (
              <div className="p-4 bg-amber-50 dark:bg-amber-950 rounded-lg">
                <p className="font-medium text-amber-800 dark:text-amber-200 mb-2">💡 Saran</p>
                <ul className="space-y-1">
                  {nonEssentialRecap.suggestions.map((suggestion, i) => (
                    <li key={i} className="text-sm text-amber-700 dark:text-amber-300 flex items-start gap-2">
                      <span>•</span>
                      {suggestion}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
