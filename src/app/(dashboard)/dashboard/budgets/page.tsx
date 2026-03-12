"use client";

import { useState, useEffect } from "react";
import { Plus, Target, AlertTriangle, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BudgetForm, BudgetList } from "@/components/budgets";
import { useBudgets } from "@/hooks/use-budgets";
import type { Budget, CreateBudgetInput } from "@/types";

// Format currency to IDR
function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function BudgetsPage() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingBudget, setEditingBudget] = useState<Budget | null>(null);

  const { budgets, loading, fetchBudgets, createBudget, updateBudget, deleteBudget } =
    useBudgets();

  useEffect(() => {
    fetchBudgets();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Calculate summary
  const totalBudget = budgets.reduce((sum, b) => sum + b.amount, 0);
  const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0);
  const overBudgetCount = budgets.filter((b) => (b.percentage || 0) >= 100).length;
  const onTrackCount = budgets.filter((b) => (b.percentage || 0) < 80).length;

  const handleSubmit = async (data: CreateBudgetInput) => {
    try {
      if (editingBudget) {
        await updateBudget(editingBudget.id, data);
        toast.success("Budget berhasil diperbarui");
      } else {
        await createBudget(data);
        toast.success("Budget berhasil ditambahkan");
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Terjadi kesalahan");
      throw error;
    }
  };

  const handleEdit = (budget: Budget) => {
    setEditingBudget(budget);
    setIsFormOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Apakah Anda yakin ingin menghapus budget ini?")) return;

    try {
      await deleteBudget(id);
      toast.success("Budget berhasil dihapus");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Gagal menghapus");
    }
  };

  const handleFormClose = (open: boolean) => {
    setIsFormOpen(open);
    if (!open) {
      setEditingBudget(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Budget</h1>
          <p className="text-muted-foreground">
            Atur batas pengeluaran bulanan Anda
          </p>
        </div>
        <Button onClick={() => setIsFormOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Tambah Budget
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Budget
            </CardTitle>
            <Target className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{formatCurrency(totalBudget)}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Terpakai
            </CardTitle>
            <Target className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-orange-600">
              {formatCurrency(totalSpent)}
            </p>
            <p className="text-xs text-muted-foreground">
              {totalBudget > 0 ? Math.round((totalSpent / totalBudget) * 100) : 0}%
              dari total
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Melebihi Budget
            </CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-red-600">{overBudgetCount}</p>
            <p className="text-xs text-muted-foreground">kategori</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              On Track
            </CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-600">{onTrackCount}</p>
            <p className="text-xs text-muted-foreground">kategori</p>
          </CardContent>
        </Card>
      </div>

      {/* Budget List */}
      <BudgetList
        budgets={budgets}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Budget Form Modal */}
      <BudgetForm
        open={isFormOpen}
        onOpenChange={handleFormClose}
        onSubmit={handleSubmit}
        initialData={editingBudget}
      />
    </div>
  );
}
