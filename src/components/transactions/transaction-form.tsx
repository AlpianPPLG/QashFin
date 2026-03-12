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
import type { Transaction, CreateTransactionInput } from "@/types";

type FormData = {
  amount: number;
  type: "INCOME" | "EXPENSE";
  categoryId: string;
  description?: string;
  date: string;
  isNonEssential: boolean;
};

interface TransactionFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: CreateTransactionInput) => Promise<void>;
  initialData?: Transaction | null;
}

export function TransactionForm({
  open,
  onOpenChange,
  onSubmit,
  initialData,
}: TransactionFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedType, setSelectedType] = useState<"INCOME" | "EXPENSE">("EXPENSE");
  const { categories, fetchCategories } = useCategories();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      type: "EXPENSE",
      date: new Date().toISOString().split("T")[0],
      isNonEssential: false,
    },
  });

  const type = watch("type");

  useEffect(() => {
    if (open) {
      fetchCategories();
    }
  }, [open, fetchCategories]);

  useEffect(() => {
    if (initialData) {
      setValue("amount", initialData.amount);
      setValue("type", initialData.type);
      setValue("categoryId", initialData.categoryId);
      setValue("description", initialData.description || "");
      setValue("date", initialData.date.split("T")[0]);
      setValue("isNonEssential", initialData.isNonEssential);
      setSelectedType(initialData.type);
    } else {
      reset({
        type: "EXPENSE",
        date: new Date().toISOString().split("T")[0],
        isNonEssential: false,
      });
      setSelectedType("EXPENSE");
    }
  }, [initialData, setValue, reset]);

  const filteredCategories = categories.filter((cat) => cat.type === type);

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
            {initialData ? "Edit Transaksi" : "Tambah Transaksi"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          {/* Type Selection */}
          <div className="grid grid-cols-2 gap-2">
            <Button
              type="button"
              variant={selectedType === "EXPENSE" ? "default" : "outline"}
              className={selectedType === "EXPENSE" ? "bg-red-600 hover:bg-red-700" : ""}
              onClick={() => {
                setSelectedType("EXPENSE");
                setValue("type", "EXPENSE");
                setValue("categoryId", "");
              }}
            >
              Pengeluaran
            </Button>
            <Button
              type="button"
              variant={selectedType === "INCOME" ? "default" : "outline"}
              className={selectedType === "INCOME" ? "bg-green-600 hover:bg-green-700" : ""}
              onClick={() => {
                setSelectedType("INCOME");
                setValue("type", "INCOME");
                setValue("categoryId", "");
              }}
            >
              Pemasukan
            </Button>
          </div>

          {/* Amount */}
          <div className="space-y-2">
            <Label htmlFor="amount">Jumlah</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                Rp
              </span>
              <Input
                id="amount"
                type="number"
                min={0}
                step={1000}
                className="pl-10"
                placeholder="0"
                {...register("amount")}
              />
            </div>
            {errors.amount && (
              <p className="text-sm text-red-500">{errors.amount.message}</p>
            )}
          </div>

          {/* Category */}
          <div className="space-y-2">
            <Label htmlFor="category">Kategori</Label>
            <Select
              onValueChange={(value) => value && setValue("categoryId", value)}
              defaultValue={initialData?.categoryId}
            >
              <SelectTrigger>
                <SelectValue placeholder="Pilih kategori" />
              </SelectTrigger>
              <SelectContent>
                {filteredCategories.map((cat) => (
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

          {/* Date */}
          <div className="space-y-2">
            <Label htmlFor="date">Tanggal</Label>
            <Input id="date" type="date" {...register("date")} />
            {errors.date && (
              <p className="text-sm text-red-500">{errors.date.message}</p>
            )}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Keterangan (opsional)</Label>
            <Input
              id="description"
              placeholder="Catatan transaksi"
              {...register("description")}
            />
          </div>

          {/* Non-Essential Toggle (for expenses) */}
          {selectedType === "EXPENSE" && (
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="isNonEssential"
                className="h-4 w-4 rounded border-gray-300"
                {...register("isNonEssential")}
              />
              <Label htmlFor="isNonEssential" className="text-sm font-normal">
                Tandai sebagai pengeluaran tidak penting
              </Label>
            </div>
          )}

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
