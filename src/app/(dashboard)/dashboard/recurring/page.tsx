"use client";

import { useState, useEffect, useCallback } from "react";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import {
  Plus,
  RefreshCw,
  Calendar,
  Pause,
  Play,
  Pencil,
  Trash2,
  TrendingUp,
  TrendingDown,
  Clock,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  type: "INCOME" | "EXPENSE";
}

interface RecurringTransaction {
  id: string;
  name: string;
  amount: number;
  type: "INCOME" | "EXPENSE";
  frequency: "DAILY" | "WEEKLY" | "MONTHLY" | "YEARLY";
  startDate: string;
  endDate: string | null;
  nextDueDate: string;
  isActive: boolean;
  category: Category;
}

// Format currency to IDR
function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

const frequencyLabels: Record<string, string> = {
  DAILY: "Harian",
  WEEKLY: "Mingguan",
  MONTHLY: "Bulanan",
  YEARLY: "Tahunan",
};

export default function RecurringPage() {
  const [recurring, setRecurring] = useState<RecurringTransaction[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  
  // Form state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<RecurringTransaction | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    amount: "",
    type: "EXPENSE" as "INCOME" | "EXPENSE",
    categoryId: "",
    frequency: "MONTHLY" as "DAILY" | "WEEKLY" | "MONTHLY" | "YEARLY",
    startDate: new Date().toISOString().split("T")[0],
    endDate: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const fetchRecurring = useCallback(async () => {
    try {
      const res = await fetch("/api/recurring");
      if (res.ok) {
        const data = await res.json();
        setRecurring(data.data);
      }
    } catch (error) {
      console.error("Error fetching recurring:", error);
      toast.error("Gagal memuat data");
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchCategories = useCallback(async () => {
    try {
      const res = await fetch("/api/categories");
      if (res.ok) {
        const data = await res.json();
        setCategories(data.data);
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  }, []);

  useEffect(() => {
    fetchRecurring();
    fetchCategories();
  }, [fetchRecurring, fetchCategories]);

  const handleProcess = async () => {
    try {
      setProcessing(true);
      const res = await fetch("/api/recurring/process", { method: "POST" });
      const data = await res.json();
      
      if (res.ok) {
        toast.success(data.message);
        fetchRecurring();
      } else {
        toast.error(data.error || "Gagal memproses");
      }
    } catch (error) {
      console.error("Process error:", error);
      toast.error("Terjadi kesalahan");
    } finally {
      setProcessing(false);
    }
  };

  const handleToggleActive = async (item: RecurringTransaction) => {
    try {
      const res = await fetch(`/api/recurring/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: !item.isActive }),
      });

      if (res.ok) {
        toast.success(item.isActive ? "Dijeda" : "Diaktifkan");
        fetchRecurring();
      } else {
        toast.error("Gagal mengubah status");
      }
    } catch (error) {
      console.error("Toggle error:", error);
      toast.error("Terjadi kesalahan");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Apakah Anda yakin ingin menghapus transaksi berulang ini?")) return;

    try {
      const res = await fetch(`/api/recurring/${id}`, { method: "DELETE" });
      if (res.ok) {
        toast.success("Berhasil dihapus");
        fetchRecurring();
      } else {
        toast.error("Gagal menghapus");
      }
    } catch (error) {
      console.error("Delete error:", error);
      toast.error("Terjadi kesalahan");
    }
  };

  const handleEdit = (item: RecurringTransaction) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      amount: item.amount.toString(),
      type: item.type,
      categoryId: item.category.id,
      frequency: item.frequency,
      startDate: item.startDate.split("T")[0],
      endDate: item.endDate ? item.endDate.split("T")[0] : "",
    });
    setIsFormOpen(true);
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.amount || !formData.categoryId) {
      toast.error("Lengkapi semua field yang wajib");
      return;
    }

    try {
      setSubmitting(true);
      
      const payload = {
        name: formData.name,
        amount: parseInt(formData.amount),
        type: formData.type,
        categoryId: formData.categoryId,
        frequency: formData.frequency,
        startDate: formData.startDate,
        endDate: formData.endDate || null,
      };

      const url = editingItem ? `/api/recurring/${editingItem.id}` : "/api/recurring";
      const method = editingItem ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        toast.success(editingItem ? "Berhasil diperbarui" : "Berhasil ditambahkan");
        setIsFormOpen(false);
        setEditingItem(null);
        resetForm();
        fetchRecurring();
      } else {
        const data = await res.json();
        toast.error(data.error || "Gagal menyimpan");
      }
    } catch (error) {
      console.error("Submit error:", error);
      toast.error("Terjadi kesalahan");
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      amount: "",
      type: "EXPENSE",
      categoryId: "",
      frequency: "MONTHLY",
      startDate: new Date().toISOString().split("T")[0],
      endDate: "",
    });
  };

  const handleFormClose = (open: boolean) => {
    setIsFormOpen(open);
    if (!open) {
      setEditingItem(null);
      resetForm();
    }
  };

  // Calculate summary
  const activeCount = recurring.filter((r) => r.isActive).length;
  const monthlyIncome = recurring
    .filter((r) => r.isActive && r.type === "INCOME")
    .reduce((sum, r) => {
      if (r.frequency === "MONTHLY") return sum + r.amount;
      if (r.frequency === "YEARLY") return sum + r.amount / 12;
      if (r.frequency === "WEEKLY") return sum + r.amount * 4;
      if (r.frequency === "DAILY") return sum + r.amount * 30;
      return sum;
    }, 0);
  const monthlyExpense = recurring
    .filter((r) => r.isActive && r.type === "EXPENSE")
    .reduce((sum, r) => {
      if (r.frequency === "MONTHLY") return sum + r.amount;
      if (r.frequency === "YEARLY") return sum + r.amount / 12;
      if (r.frequency === "WEEKLY") return sum + r.amount * 4;
      if (r.frequency === "DAILY") return sum + r.amount * 30;
      return sum;
    }, 0);
  const dueCount = recurring.filter((r) => {
    if (!r.isActive) return false;
    const dueDate = new Date(r.nextDueDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return dueDate <= today;
  }).length;

  const filteredCategories = categories.filter((c) => c.type === formData.type);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-100">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Transaksi Berulang</h1>
          <p className="text-muted-foreground">
            Kelola pemasukan dan pengeluaran rutin Anda
          </p>
        </div>
        <div className="flex gap-2">
          {dueCount > 0 && (
            <Button variant="outline" onClick={handleProcess} disabled={processing}>
              <RefreshCw className={`h-4 w-4 mr-2 ${processing ? "animate-spin" : ""}`} />
              Proses ({dueCount})
            </Button>
          )}
          <Button onClick={() => setIsFormOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Tambah
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Aktif
            </CardTitle>
            <RefreshCw className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{activeCount}</p>
            <p className="text-xs text-muted-foreground">transaksi berulang</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Pemasukan Bulanan
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-600">
              {formatCurrency(Math.round(monthlyIncome))}
            </p>
            <p className="text-xs text-muted-foreground">estimasi per bulan</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Pengeluaran Bulanan
            </CardTitle>
            <TrendingDown className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-red-600">
              {formatCurrency(Math.round(monthlyExpense))}
            </p>
            <p className="text-xs text-muted-foreground">estimasi per bulan</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Jatuh Tempo
            </CardTitle>
            <Clock className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-orange-600">{dueCount}</p>
            <p className="text-xs text-muted-foreground">perlu diproses</p>
          </CardContent>
        </Card>
      </div>

      {/* List */}
      <Card>
        <CardHeader>
          <CardTitle>Daftar Transaksi Berulang</CardTitle>
          <CardDescription>
            Transaksi yang akan dijalankan secara otomatis
          </CardDescription>
        </CardHeader>
        <CardContent>
          {recurring.length === 0 ? (
            <div className="text-center py-12">
              <RefreshCw className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold">Belum ada transaksi berulang</h3>
              <p className="text-muted-foreground mb-4">
                Tambahkan gaji, cicilan, atau subscription rutin Anda
              </p>
              <Button onClick={() => setIsFormOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Tambah Transaksi Berulang
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {recurring.map((item) => (
                <div
                  key={item.id}
                  className={`flex items-center justify-between p-4 rounded-lg border ${
                    !item.isActive ? "opacity-60 bg-muted/50" : ""
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-lg"
                      style={{ backgroundColor: item.category.color + "20" }}
                    >
                      {item.category.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-medium">{item.name}</p>
                        <Badge variant={item.isActive ? "default" : "secondary"}>
                          {item.isActive ? "Aktif" : "Dijeda"}
                        </Badge>
                        <Badge variant="outline">
                          {frequencyLabels[item.frequency]}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <span>{item.category.name}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {format(new Date(item.nextDueDate), "d MMM yyyy", { locale: id })}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <p className={`font-semibold ${
                      item.type === "INCOME" ? "text-green-600" : "text-red-600"
                    }`}>
                      {item.type === "INCOME" ? "+" : "-"}
                      {formatCurrency(item.amount)}
                    </p>
                    
                    <div className="flex gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleToggleActive(item)}
                        title={item.isActive ? "Jeda" : "Aktifkan"}
                      >
                        {item.isActive ? (
                          <Pause className="h-4 w-4" />
                        ) : (
                          <Play className="h-4 w-4" />
                        )}
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleEdit(item)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(item.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Form Dialog */}
      <Dialog open={isFormOpen} onOpenChange={handleFormClose}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editingItem ? "Edit Transaksi Berulang" : "Tambah Transaksi Berulang"}
            </DialogTitle>
            <DialogDescription>
              {editingItem
                ? "Perbarui detail transaksi berulang"
                : "Tambahkan pemasukan atau pengeluaran rutin"}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nama*</Label>
              <Input
                id="name"
                placeholder="Contoh: Gaji Bulanan, Cicilan Motor"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="type">Tipe*</Label>
                <Select
                  value={formData.type}
                  onValueChange={(v) => {
                    if (v === "INCOME" || v === "EXPENSE") {
                      setFormData({ ...formData, type: v, categoryId: "" });
                    }
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih tipe" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="INCOME">Pemasukan</SelectItem>
                    <SelectItem value="EXPENSE">Pengeluaran</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="frequency">Frekuensi*</Label>
                <Select
                  value={formData.frequency}
                  onValueChange={(v) => {
                    if (v === "DAILY" || v === "WEEKLY" || v === "MONTHLY" || v === "YEARLY") {
                      setFormData({ ...formData, frequency: v });
                    }
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih frekuensi" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="DAILY">Harian</SelectItem>
                    <SelectItem value="WEEKLY">Mingguan</SelectItem>
                    <SelectItem value="MONTHLY">Bulanan</SelectItem>
                    <SelectItem value="YEARLY">Tahunan</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="amount">Jumlah*</Label>
              <Input
                id="amount"
                type="number"
                placeholder="0"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Kategori*</Label>
              <Select
                value={formData.categoryId}
                onValueChange={(v) => {
                  if (v) setFormData({ ...formData, categoryId: v });
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Pilih kategori" />
                </SelectTrigger>
                <SelectContent>
                  {filteredCategories.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>
                      {cat.icon} {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startDate">Tanggal Mulai*</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="endDate">Tanggal Selesai</Label>
                <Input
                  id="endDate"
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  placeholder="Opsional"
                />
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => handleFormClose(false)}>
              Batal
            </Button>
            <Button onClick={handleSubmit} disabled={submitting}>
              {submitting ? "Menyimpan..." : editingItem ? "Perbarui" : "Simpan"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
