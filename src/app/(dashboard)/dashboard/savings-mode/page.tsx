"use client";

import { useState } from "react";
import {
  PiggyBank,
  AlertTriangle,
  Shield,
  TrendingDown,
  Settings,
  Power,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { useSavingsMode } from "@/features/savings-mode";
import { toast } from "sonner";

// Format currency to IDR
function formatCurrency(amount: number): string { 
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function SavingsModePage() {
  const { savingsMode, status, isLoading, error, toggleSavingsMode, updateSettings, refetch } = useSavingsMode();
  const [isToggling, setIsToggling] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [threshold, setThreshold] = useState<string>("");
  const [dailyAllowance, setDailyAllowance] = useState<string>("");

  const handleToggle = async () => {
    setIsToggling(true);
    try {
      await toggleSavingsMode();
      toast.success(status?.isActive ? "Mode Hemat dinonaktifkan" : "Mode Hemat diaktifkan");
    } catch {
      toast.error("Gagal mengubah status Mode Hemat");
    } finally {
      setIsToggling(false);
    }
  };

  const handleSaveSettings = async () => {
    setIsSaving(true);
    try {
      const data: { threshold?: number; dailyAllowance?: number } = {};
      
      if (threshold) {
        data.threshold = parseInt(threshold);
      }
      if (dailyAllowance) {
        data.dailyAllowance = parseInt(dailyAllowance);
      }

      await updateSettings(data);
      toast.success("Pengaturan berhasil disimpan");
      setShowSettings(false);
      setThreshold("");
      setDailyAllowance("");
    } catch {
      toast.error("Gagal menyimpan pengaturan");
    } finally {
      setIsSaving(false);
    }
  };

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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <PiggyBank className="h-7 w-7 text-primary" />
            Mode Hemat
          </h1>
          <p className="text-muted-foreground">
            Aktifkan Mode Hemat untuk mengontrol pengeluaran saat kondisi keuangan kritis
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowSettings(!showSettings)}
        >
          <Settings className="h-4 w-4 mr-2" />
          Pengaturan
        </Button>
      </div>

      {/* Auto-activation Warning */}
      {status?.shouldAutoActivate && !status.isActive && (
        <Card className="border-orange-500 bg-orange-50 dark:bg-orange-950">
          <CardContent className="flex items-center gap-4 py-4">
            <AlertTriangle className="h-10 w-10 text-orange-500" />
            <div className="flex-1">
              <h3 className="font-semibold text-orange-800 dark:text-orange-200">
                Saldo di Bawah Threshold!
              </h3>
              <p className="text-sm text-orange-700 dark:text-orange-300">
                Saldo Anda ({formatCurrency(status.currentBalance)}) di bawah batas minimum ({formatCurrency(status.threshold)}). 
                Disarankan untuk mengaktifkan Mode Hemat.
              </p>
            </div>
            <Button onClick={handleToggle} disabled={isToggling} className="bg-orange-600 hover:bg-orange-700">
              {isToggling ? <Loader2 className="h-4 w-4 animate-spin" /> : "Aktifkan Sekarang"}
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Status Card */}
      <Card className={status?.isActive ? "border-primary bg-primary/5" : ""}>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`p-3 rounded-full ${status?.isActive ? "bg-primary text-white" : "bg-gray-200 dark:bg-gray-700"}`}>
                <Shield className="h-6 w-6" />
              </div>
              <div>
                <CardTitle>Status Mode Hemat</CardTitle>
                <CardDescription>
                  {status?.isActive ? "Mode Hemat sedang aktif" : "Mode Hemat tidak aktif"}
                </CardDescription>
              </div>
            </div>
            <Button
              onClick={handleToggle}
              disabled={isToggling}
              variant={status?.isActive ? "destructive" : "default"}
              size="lg"
            >
              {isToggling ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <Power className="h-4 w-4 mr-2" />
              )}
              {status?.isActive ? "Nonaktifkan" : "Aktifkan"}
            </Button>
          </div>
        </CardHeader>
        {status?.isActive && (
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                <p className="text-sm text-muted-foreground">Hari Aktif</p>
                <p className="text-2xl font-bold">{status.daysActive}</p>
              </div>
              <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                <p className="text-sm text-muted-foreground">Saldo Saat Ini</p>
                <p className="text-xl font-bold">{formatCurrency(status.currentBalance)}</p>
              </div>
              <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                <p className="text-sm text-muted-foreground">Pengeluaran Hari Ini</p>
                <p className="text-xl font-bold text-red-600">{formatCurrency(status.todaySpent)}</p>
              </div>
              <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                <p className="text-sm text-muted-foreground">Sisa Jatah Harian</p>
                <p className={`text-xl font-bold ${status.remainingAllowance > 0 ? "text-green-600" : "text-red-600"}`}>
                  {formatCurrency(status.remainingAllowance)}
                </p>
              </div>
            </div>

            {/* Recovery Progress */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Progress Pemulihan</span>
                <span>{status.recoveryProgress}%</span>
              </div>
              <Progress value={status.recoveryProgress} className="h-3" />
              <p className="text-xs text-muted-foreground">
                Capai 100% untuk keluar dari Mode Hemat dengan aman
              </p>
            </div>
          </CardContent>
        )}
      </Card>

      {/* Settings Panel */}
      {showSettings && (
        <Card>
          <CardHeader>
            <CardTitle>Pengaturan Mode Hemat</CardTitle>
            <CardDescription>
              Atur threshold dan jatah harian untuk Mode Hemat
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="threshold">Threshold Saldo Minimum</Label>
                <Input
                  id="threshold"
                  type="number"
                  placeholder={savingsMode?.threshold?.toString() || "500000"}
                  value={threshold}
                  onChange={(e) => setThreshold(e.target.value)}
                />
                <p className="text-xs text-muted-foreground">
                  Mode Hemat akan disarankan untuk diaktifkan saat saldo di bawah nilai ini
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="dailyAllowance">Jatah Pengeluaran Harian</Label>
                <Input
                  id="dailyAllowance"
                  type="number"
                  placeholder={savingsMode?.dailyAllowance?.toString() || "50000"}
                  value={dailyAllowance}
                  onChange={(e) => setDailyAllowance(e.target.value)}
                />
                <p className="text-xs text-muted-foreground">
                  Batas maksimal pengeluaran per hari saat Mode Hemat aktif
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowSettings(false)}>
                Batal
              </Button>
              <Button onClick={handleSaveSettings} disabled={isSaving}>
                {isSaving && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
                Simpan
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tips Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingDown className="h-5 w-5" />
            Tips Mode Hemat
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              Prioritaskan pengeluaran untuk kebutuhan esensial (makanan, transportasi, tagihan)
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              Tunda pembelian non-esensial seperti hiburan, jajan, atau belanja online
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              Manfaatkan jatah harian sebagai panduan maksimal pengeluaran per hari
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              Pantau progress pemulihan untuk melihat kapan bisa keluar dari Mode Hemat
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              Catat setiap transaksi untuk membantu mengontrol pengeluaran
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
