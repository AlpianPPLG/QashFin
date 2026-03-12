"use client";

import { useState, useEffect } from "react";
import { Plus, Filter, TrendingUp, TrendingDown } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TransactionForm, TransactionList } from "@/components/transactions";
import { useTransactions } from "@/hooks/use-transactions";
import type { Transaction, CreateTransactionInput } from "@/types";

// Format currency to IDR
function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function TransactionsPage() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [activeTab, setActiveTab] = useState<"all" | "income" | "expense">("all");

  const allTransactions = useTransactions();
  const incomeTransactions = useTransactions({ type: "INCOME" });
  const expenseTransactions = useTransactions({ type: "EXPENSE" });

  useEffect(() => {
    allTransactions.fetchTransactions();
    incomeTransactions.fetchTransactions();
    expenseTransactions.fetchTransactions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Calculate summary
  const totalIncome = incomeTransactions.transactions.reduce(
    (sum, t) => sum + t.amount,
    0
  );
  const totalExpense = expenseTransactions.transactions.reduce(
    (sum, t) => sum + t.amount,
    0
  );
  const balance = totalIncome - totalExpense;

  const handleSubmit = async (data: CreateTransactionInput) => {
    try {
      if (editingTransaction) {
        await allTransactions.updateTransaction(editingTransaction.id, data);
        toast.success("Transaksi berhasil diperbarui");
      } else {
        await allTransactions.createTransaction(data);
        toast.success("Transaksi berhasil ditambahkan");
      }
      // Refresh other lists too
      incomeTransactions.fetchTransactions();
      expenseTransactions.fetchTransactions();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Terjadi kesalahan");
      throw error;
    }
  };

  const handleEdit = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setIsFormOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Apakah Anda yakin ingin menghapus transaksi ini?")) return;

    try {
      await allTransactions.deleteTransaction(id);
      toast.success("Transaksi berhasil dihapus");
      // Refresh other lists too
      incomeTransactions.fetchTransactions();
      expenseTransactions.fetchTransactions();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Gagal menghapus");
    }
  };

  const handleFormClose = (open: boolean) => {
    setIsFormOpen(open);
    if (!open) {
      setEditingTransaction(null);
    }
  };

  const getCurrentTransactions = () => {
    switch (activeTab) {
      case "income":
        return {
          list: incomeTransactions.transactions,
          loading: incomeTransactions.loading,
        };
      case "expense":
        return {
          list: expenseTransactions.transactions,
          loading: expenseTransactions.loading,
        };
      default:
        return {
          list: allTransactions.transactions,
          loading: allTransactions.loading,
        };
    }
  };

  const { list, loading } = getCurrentTransactions();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Transaksi</h1>
          <p className="text-muted-foreground">
            Kelola pemasukan dan pengeluaran Anda
          </p>
        </div>
        <Button onClick={() => setIsFormOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Tambah Transaksi
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Pemasukan
            </CardTitle>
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
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Pengeluaran
            </CardTitle>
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
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Saldo
            </CardTitle>
            <Filter className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <p
              className={`text-2xl font-bold ${
                balance >= 0 ? "text-green-600" : "text-red-600"
              }`}
            >
              {formatCurrency(balance)}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Transactions List with Tabs */}
      <Card>
        <CardHeader>
          <Tabs
            value={activeTab}
            onValueChange={(v) => setActiveTab(v as "all" | "income" | "expense")}
          >
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="all">
                Semua ({allTransactions.transactions.length})
              </TabsTrigger>
              <TabsTrigger value="income" className="text-green-600">
                Pemasukan ({incomeTransactions.transactions.length})
              </TabsTrigger>
              <TabsTrigger value="expense" className="text-red-600">
                Pengeluaran ({expenseTransactions.transactions.length})
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>
        <CardContent>
          <TransactionList
            transactions={list}
            loading={loading}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </CardContent>
      </Card>

      {/* Transaction Form Modal */}
      <TransactionForm
        open={isFormOpen}
        onOpenChange={handleFormClose}
        onSubmit={handleSubmit}
        initialData={editingTransaction}
      />
    </div>
  );
}
