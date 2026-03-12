"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCategories } from "@/hooks/use-transactions";
import type { Budget, CreateBudgetInput } from "@/types";

type FormData = {
  categoryId: string;
  amount: number;
  period: string;
  warningAt: number;
};

interface BudgetFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: CreateBudgetInput) => Promise<void>;
  initialData?: Budget | null;
}

// Get current and next few months for period selection
function getPeriodOptions() {
  const options = [];
  const now = new Date();
  
  for (let i = 0; i < 6; i++) {
    const date = new Date(now.getFullYear(), now.getMonth() + i, 1);
    const value = date.toISOString().substring(0, 7) + "-01";
    const label = date.toLocaleDateString("id-ID", {
      month: "long",
      year: "numeric",
    });
    options.push({ value, label });
  }
  
  return options;
}

export function BudgetForm({
  open,
  onOpenChange,
  onSubmit,
  initialData,
}: BudgetFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { categories, fetchCategories } = useCategories();

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      warningAt: 80,
      period: new Date().toISOString().substring(0, 7) + "-01",
    },
  });

  useEffect(() => {
    if (open) {
      fetchCategories();
    }
  }, [open, fetchCategories]);

  useEffect(() => {
    if (initialData) {
      setValue("categoryId", initialData.categoryId);
      setValue("amount", initialData.amount);
      setValue("period", initialData.period.split("T")[0]);
      setValue("warningAt", initialData.warningAt);
    } else {
      reset({
        warningAt: 80,
        period: new Date().toISOString().substring(0, 7) + "-01",
      });
    }
  }, [initialData, setValue, reset]);

  // Only expense categories for budgets
  const expenseCategories = categories.filter((cat) => cat.type === "EXPENSE");
  const periodOptions = getPeriodOptions();

  const handleFormSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      await onSubmit(data);
      reset();
      onOpenChange(false);
    } catch (error) {
      console.error("Submit error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-106.25">
        <DialogHeader>
          <DialogTitle>
            {initialData ? "Edit Budget" : "Tambah Budget"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          {/* Category */}
          <div className="space-y-2">
            <Label htmlFor="category">Kategori</Label>
            <Select
              onValueChange={(value) => value && setValue("categoryId", value)}
              defaultValue={initialData?.categoryId}
            >
              <SelectTrigger>
                <SelectValue placeholder="Pilih kategori pengeluaran" />
              </SelectTrigger>
              <SelectContent>
                {expenseCategories.map((cat) => (
                  <SelectItem key={cat.id} value={cat.id}>
                    <span className="flex items-center gap-2">
                      <span>{cat.icon}</span>
                      <span>{cat.name}</span>
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.categoryId && (
              <p className="text-sm text-red-500">{errors.categoryId.message}</p>
            )}
          </div>

          {/* Amount */}
          <div className="space-y-2">
            <Label htmlFor="amount">Batas Budget</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                Rp
              </span>
              <Input
                id="amount"
                type="number"
                min={0}
                step={10000}
                className="pl-10"
                placeholder="0"
                {...register("amount")}
              />
            </div>
            {errors.amount && (
              <p className="text-sm text-red-500">{errors.amount.message}</p>
            )}
          </div>

          {/* Period */}
          <div className="space-y-2">
            <Label htmlFor="period">Periode</Label>
            <Select
              onValueChange={(value) => value && setValue("period", value)}
              defaultValue={initialData?.period.split("T")[0] || periodOptions[0].value}
            >
              <SelectTrigger>
                <SelectValue placeholder="Pilih periode" />
              </SelectTrigger>
              <SelectContent>
                {periodOptions.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.period && (
              <p className="text-sm text-red-500">{errors.period.message}</p>
            )}
          </div>

          {/* Warning At */}
          <div className="space-y-2">
            <Label htmlFor="warningAt">Peringatan pada (%)</Label>
            <Input
              id="warningAt"
              type="number"
              min={1}
              max={100}
              placeholder="80"
              {...register("warningAt")}
            />
            <p className="text-xs text-muted-foreground">
              Anda akan mendapat peringatan ketika budget mencapai persentase ini
            </p>
            {errors.warningAt && (
              <p className="text-sm text-red-500">{errors.warningAt.message}</p>
            )}
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Batal
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Menyimpan..." : "Simpan"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
