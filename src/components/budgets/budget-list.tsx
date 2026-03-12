"use client";

import { Edit, Trash2, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { Budget } from "@/types";

// Format currency to IDR
function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

interface BudgetItemProps {
  budget: Budget;
  onEdit: (budget: Budget) => void;
  onDelete: (id: string) => void;
}

export function BudgetItem({ budget, onEdit, onDelete }: BudgetItemProps) {
  const percentage = budget.percentage || 0;
  const remaining = budget.remaining || budget.amount - budget.spent;
  const isOverBudget = percentage >= 100;
  const isWarning = percentage >= budget.warningAt;

  // Determine progress bar color
  const getProgressColor = () => {
    if (isOverBudget) return "bg-red-500";
    if (isWarning) return "bg-yellow-500";
    return "bg-green-500";
  };

  return (
    <Card className={`hover:shadow-md transition-shadow ${isOverBudget ? "border-red-200" : ""}`}>
      <CardContent className="p-4">
        <div className="space-y-3">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-lg"
                style={{ backgroundColor: budget.category?.color + "20" }}
              >
                {budget.category?.icon || "💰"}
              </div>
              <div>
                <p className="font-medium">{budget.category?.name}</p>
                <p className="text-xs text-muted-foreground">
                  {new Date(budget.period).toLocaleDateString("id-ID", {
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {isWarning && !isOverBudget && (
                <Badge variant="outline" className="text-yellow-600 border-yellow-600">
                  <AlertTriangle className="h-3 w-3 mr-1" />
                  Hampir habis
                </Badge>
              )}
              {isOverBudget && (
                <Badge variant="destructive">
                  <AlertTriangle className="h-3 w-3 mr-1" />
                  Melebihi budget
                </Badge>
              )}
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => onEdit(budget)}
              >
                <Edit className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-red-600 hover:text-red-700"
                onClick={() => onDelete(budget.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">
                {formatCurrency(budget.spent)} dari {formatCurrency(budget.amount)}
              </span>
              <span className={`font-medium ${isOverBudget ? "text-red-600" : isWarning ? "text-yellow-600" : "text-green-600"}`}>
                {percentage}%
              </span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-full ${getProgressColor()} transition-all duration-300`}
                style={{ width: `${Math.min(percentage, 100)}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Terpakai</span>
              <span className={remaining < 0 ? "text-red-600" : ""}>
                Sisa: {formatCurrency(remaining)}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

interface BudgetListProps {
  budgets: Budget[];
  loading?: boolean;
  onEdit: (budget: Budget) => void;
  onDelete: (id: string) => void;
}

export function BudgetList({ budgets, loading, onEdit, onDelete }: BudgetListProps) {
  if (loading) {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-1/3" />
                    <div className="h-3 bg-gray-200 rounded w-1/4" />
                  </div>
                </div>
                <div className="h-2 bg-gray-200 rounded-full" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (budgets.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <p className="text-muted-foreground">
            Belum ada budget. Buat budget pertama Anda untuk mulai mengontrol pengeluaran!
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {budgets.map((budget) => (
        <BudgetItem
          key={budget.id}
          budget={budget}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
