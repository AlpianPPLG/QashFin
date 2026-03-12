"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  Target,
  ArrowRight,
  PiggyBank,
  BarChart3,
  AlertTriangle,
  Shield,
} from "lucide-react";
import { useAuth } from "@/contexts/auth-context";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useTransactions } from "@/hooks/use-transactions";
import { useBudgets } from "@/hooks/use-budgets";
import { useSavingsMode } from "@/features/savings-mode";
import { toast } from "sonner";
import type { Transaction } from "@/types";

// Format currency to IDR
function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function DashboardPage() {
  const router = useRouter();
  const { user, logout } = useAuth();

  const { transactions, fetchTransactions, loading: transLoading } = useTransactions();
  const { budgets, fetchBudgets, loading: budgetLoading } = useBudgets();
  const { status: savingsModeStatus, toggleSavingsMode } = useSavingsMode();

  useEffect(() => {
    fetchTransactions();
    fetchBudgets();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Calculate summary
  const totalIncome = transactions
    .filter((t) => t.type === "INCOME")
    .reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = transactions
    .filter((t) => t.type === "EXPENSE")
    .reduce((sum, t) => sum + t.amount, 0);
  const balance = totalIncome - totalExpense;

  // Budget summary
  const totalBudget = budgets.reduce((sum, b) => sum + b.amount, 0);
  const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0);
  const budgetPercentage = totalBudget > 0 ? Math.round((totalSpent / totalBudget) * 100) : 0;

  // Get overbudget items
  const overbudgetItems = budgets.filter((b) => (b.percentage || 0) >= 80);

  // Recent transactions (last 5)
  const recentTransactions = transactions.slice(0, 5);

  const handleLogout = async () => {
    await logout();
    toast.success("Logout berhasil!");
    router.push("/login");
  };

  const handleActivateSavingsMode = async () => {
    try {
      await toggleSavingsMode();
      toast.success("Mode Hemat diaktifkan!");
    } catch {
      toast.error("Gagal mengaktifkan Mode Hemat");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Selamat datang, {user?.name}! 👋</h1>
          <p className="text-muted-foreground">
            Berikut ringkasan keuangan Anda
          </p>
        </div>
        <Button variant="outline" onClick={handleLogout}>
          Logout
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription>Saldo</CardDescription>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className={`text-2xl font-bold ${balance >= 0 ? "text-primary" : "text-red-600"}`}>
              {formatCurrency(balance)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription>Pemasukan</CardDescription>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-600">
              {formatCurrency(totalIncome)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription>Pengeluaran</CardDescription>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-red-600">
              {formatCurrency(totalExpense)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription>Budget Terpakai</CardDescription>
            <Target className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <p className={`text-2xl font-bold ${budgetPercentage >= 100 ? "text-red-600" : budgetPercentage >= 80 ? "text-orange-600" : "text-green-600"}`}>
              {budgetPercentage}%
            </p>
            <p className="text-xs text-muted-foreground">
              dari total budget
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Alerts Section */}
      {(savingsModeStatus?.shouldAutoActivate || overbudgetItems.length > 0 || savingsModeStatus?.isActive) && (
        <div className="space-y-3">
          {/* Savings Mode Active Banner */}
          {savingsModeStatus?.isActive && (
            <Card className="border-primary bg-primary/5">
              <CardContent className="flex items-center gap-4 py-4">
                <Shield className="h-10 w-10 text-primary" />
                <div className="flex-1">
                  <h3 className="font-semibold text-primary">Mode Hemat Aktif</h3>
                  <p className="text-sm text-muted-foreground">
                    Jatah harian: {formatCurrency(savingsModeStatus.dailyAllowance)} | 
                    Sisa hari ini: {formatCurrency(savingsModeStatus.remainingAllowance)}
                  </p>
                </div>
                <Link href="/dashboard/savings-mode">
                  <Button variant="outline" size="sm">
                    Kelola
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )}

          {/* Auto-activation Warning */}
          {savingsModeStatus?.shouldAutoActivate && !savingsModeStatus?.isActive && (
            <Card className="border-orange-500 bg-orange-50 dark:bg-orange-950">
              <CardContent className="flex items-center gap-4 py-4">
                <AlertTriangle className="h-10 w-10 text-orange-500" />
                <div className="flex-1">
                  <h3 className="font-semibold text-orange-800 dark:text-orange-200">
                    Saldo di Bawah Batas Minimum!
                  </h3>
                  <p className="text-sm text-orange-700 dark:text-orange-300">
                    Saldo Anda ({formatCurrency(savingsModeStatus.currentBalance)}) di bawah threshold ({formatCurrency(savingsModeStatus.threshold)}). 
                    Aktifkan Mode Hemat untuk mengontrol pengeluaran.
                  </p>
                </div>
                <Button onClick={handleActivateSavingsMode} className="bg-orange-600 hover:bg-orange-700">
                  Aktifkan Mode Hemat
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Overbudget Alerts */}
          {overbudgetItems.length > 0 && (
            <Card className="border-red-500 bg-red-50 dark:bg-red-950">
              <CardContent className="py-4">
                <div className="flex items-center gap-3 mb-3">
                  <AlertTriangle className="h-5 w-5 text-red-500" />
                  <h3 className="font-semibold text-red-800 dark:text-red-200">
                    Peringatan Budget!
                  </h3>
                </div>
                <div className="space-y-2">
                  {overbudgetItems.map((budget) => (
                    <div key={budget.id} className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2">
                        <span>{budget.category?.icon}</span>
                        <span className={budget.percentage && budget.percentage >= 100 ? "text-red-700 dark:text-red-300 font-medium" : "text-orange-700 dark:text-orange-300"}>
                          {budget.category?.name}
                        </span>
                      </span>
                      <span className={budget.percentage && budget.percentage >= 100 ? "text-red-600 font-bold" : "text-orange-600 font-medium"}>
                        {budget.percentage}% terpakai
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Quick Actions & Recent */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Aksi Cepat</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link href="/dashboard/transactions">
              <Button variant="outline" className="w-full justify-between">
                <span className="flex items-center gap-2">
                  <Wallet className="h-4 w-4" />
                  Kelola Transaksi
                </span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/dashboard/budgets">
              <Button variant="outline" className="w-full justify-between">
                <span className="flex items-center gap-2">
                  <Target className="h-4 w-4" />
                  Atur Budget
                </span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/dashboard/savings-mode">
              <Button variant="outline" className="w-full justify-between">
                <span className="flex items-center gap-2">
                  <PiggyBank className="h-4 w-4" />
                  Mode Hemat
                </span>
                {savingsModeStatus?.isActive ? (
                  <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">Aktif</span>
                ) : (
                  <ArrowRight className="h-4 w-4" />
                )}
              </Button>
            </Link>
            <Link href="/dashboard/analytics">
              <Button variant="outline" className="w-full justify-between">
                <span className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4" />
                  Lihat Analitik
                </span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Recent Transactions */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Transaksi Terakhir</CardTitle>
            <Link href="/dashboard/transactions">
              <Button variant="ghost" size="sm">
                Lihat Semua
                <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {transLoading ? (
              <div className="space-y-3">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="flex items-center gap-3 animate-pulse">
                    <div className="w-8 h-8 bg-gray-200 rounded-full" />
                    <div className="flex-1 space-y-1">
                      <div className="h-4 bg-gray-200 rounded w-1/3" />
                      <div className="h-3 bg-gray-200 rounded w-1/2" />
                    </div>
                    <div className="h-4 bg-gray-200 rounded w-16" />
                  </div>
                ))}
              </div>
            ) : recentTransactions.length === 0 ? (
              <p className="text-center text-muted-foreground py-4">
                Belum ada transaksi
              </p>
            ) : (
              <div className="space-y-3">
                {recentTransactions.map((t) => (
                  <TransactionRow key={t.id} transaction={t} />
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Budget Overview */}
      {budgets.length > 0 && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Progress Budget</CardTitle>
            <Link href="/dashboard/budgets">
              <Button variant="ghost" size="sm">
                Kelola Budget
                <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {budgets.slice(0, 6).map((budget) => (
                <div key={budget.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-sm">
                      <span>{budget.category?.icon}</span>
                      <span>{budget.category?.name}</span>
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {budget.percentage || 0}%
                    </span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all ${
                        (budget.percentage || 0) >= 100
                          ? "bg-red-500"
                          : (budget.percentage || 0) >= 80
                          ? "bg-yellow-500"
                          : "bg-green-500"
                      }`}
                      style={{ width: `${Math.min(budget.percentage || 0, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function TransactionRow({ transaction }: { transaction: Transaction }) {
  const isExpense = transaction.type === "EXPENSE";

  return (
    <div className="flex items-center gap-3">
      <div
        className="w-8 h-8 rounded-full flex items-center justify-center text-sm"
        style={{ backgroundColor: transaction.category?.color + "20" }}
      >
        {transaction.category?.icon || "💰"}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{transaction.category?.name}</p>
        <p className="text-xs text-muted-foreground truncate">
          {transaction.description || "Tidak ada keterangan"}
        </p>
      </div>
      <p
        className={`text-sm font-medium whitespace-nowrap ${
          isExpense ? "text-red-600" : "text-green-600"
        }`}
      >
        {isExpense ? "-" : "+"}
        {formatCurrency(transaction.amount)}
      </p>
    </div>
  );
}
