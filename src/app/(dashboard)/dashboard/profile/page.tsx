"use client";

import { useEffect, useState } from "react";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import { useAuth } from "@/contexts/auth-context";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import {
  User,
  Mail,
  Calendar,
  Receipt,
  Tag,
  Target,
  Download,
  Key,
  LogOut,
  Edit,
} from "lucide-react";
import { useRouter } from "next/navigation";

interface UserProfile {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  _count: {
    transactions: number;
    categories: number;
    budgets: number;
  };
  savingsModeSettings: {
    isEnabled: boolean;
    budgetLimit: number;
    dailyAllowance: number;
  } | null;
}

export default function ProfilePage() {
  const router = useRouter();
  const { logout } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  
  // Edit name state
  const [editNameOpen, setEditNameOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [savingName, setSavingName] = useState(false);
  
  // Change password state
  const [passwordDialogOpen, setPasswordDialogOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [savingPassword, setSavingPassword] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  
  // Export state
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  async function fetchProfile() {
    try {
      const res = await fetch("/api/profile");
      if (res.ok) {
        const data = await res.json();
        setProfile(data);
        setNewName(data.name);
      }
    } catch (error) {
      console.error("Error fetching profile:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleUpdateName() {
    if (!newName.trim() || newName.trim().length < 2) {
      return;
    }
    
    try {
      setSavingName(true);
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newName.trim() }),
      });
      
      if (res.ok) {
        const updated = await res.json();
        setProfile(prev => prev ? { ...prev, name: updated.name } : null);
        setEditNameOpen(false);
      }
    } catch (error) {
      console.error("Error updating name:", error);
    } finally {
      setSavingName(false);
    }
  }

  async function handleChangePassword() {
    setPasswordError("");
    
    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError("Semua field harus diisi");
      return;
    }
    
    if (newPassword.length < 6) {
      setPasswordError("Password baru minimal 6 karakter");
      return;
    }
    
    if (newPassword !== confirmPassword) {
      setPasswordError("Password baru dan konfirmasi tidak sama");
      return;
    }
    
    try {
      setSavingPassword(true);
      const res = await fetch("/api/profile/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword, confirmPassword }),
      });
      
      const data = await res.json();
      
      if (res.ok) {
        setPasswordDialogOpen(false);
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
        alert("Password berhasil diubah!");
      } else {
        setPasswordError(data.error || "Terjadi kesalahan");
      }
    } catch (error) {
      console.error("Error changing password:", error);
      setPasswordError("Terjadi kesalahan server");
    } finally {
      setSavingPassword(false);
    }
  }

  async function handleExportAll() {
    try {
      setExporting(true);
      const res = await fetch("/api/export/transactions");
      if (res.ok) {
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `transaksi_semua_${new Date().toISOString().split("T")[0]}.csv`;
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
  }

  function handleLogout() {
    logout();
    router.push("/login");
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-100">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="text-center py-12">
        <User className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-semibold">Error</h3>
        <p className="text-muted-foreground">Gagal memuat profil</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Profil & Pengaturan</h1>
        <p className="text-muted-foreground">
          Kelola informasi akun dan preferensi Anda
        </p>
      </div>

      {/* Profile Info */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Informasi Akun
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-xl font-bold text-primary">
                  {profile.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <p className="font-semibold">{profile.name}</p>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <Mail className="h-3 w-3" />
                  {profile.email}
                </p>
              </div>
            </div>
            
            <Dialog open={editNameOpen} onOpenChange={setEditNameOpen}>
              <DialogTrigger render={<Button variant="outline" size="sm" />}>
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Ubah Nama</DialogTitle>
                  <DialogDescription>
                    Masukkan nama baru Anda
                  </DialogDescription>
                </DialogHeader>
                <div className="py-4">
                  <Label htmlFor="name">Nama</Label>
                  <Input
                    id="name"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Nama lengkap"
                  />
                </div>
                <DialogFooter>
                  <Button
                    variant="outline"
                    onClick={() => setEditNameOpen(false)}
                  >
                    Batal
                  </Button>
                  <Button
                    onClick={handleUpdateName}
                    disabled={savingName || !newName.trim()}
                  >
                    {savingName ? "Menyimpan..." : "Simpan"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-2 text-muted-foreground mb-1">
                <Calendar className="h-4 w-4" />
                Bergabung sejak
              </div>
              <p className="font-medium">
                {format(new Date(profile.createdAt), "d MMMM yyyy", { locale: id })}
              </p>
            </div>
            
            <div className="p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-2 text-muted-foreground mb-1">
                Mode Hemat
              </div>
              <Badge variant={profile.savingsModeSettings?.isEnabled ? "default" : "secondary"}>
                {profile.savingsModeSettings?.isEnabled ? "Aktif" : "Nonaktif"}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Statistics */}
      <Card>
        <CardHeader>
          <CardTitle>Statistik Akun</CardTitle>
          <CardDescription>Ringkasan aktivitas Anda di QashFin</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <Receipt className="h-6 w-6 mx-auto mb-2 text-primary" />
              <p className="text-2xl font-bold">{profile._count.transactions}</p>
              <p className="text-sm text-muted-foreground">Transaksi</p>
            </div>
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <Tag className="h-6 w-6 mx-auto mb-2 text-primary" />
              <p className="text-2xl font-bold">{profile._count.categories}</p>
              <p className="text-sm text-muted-foreground">Kategori</p>
            </div>
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <Target className="h-6 w-6 mx-auto mb-2 text-primary" />
              <p className="text-2xl font-bold">{profile._count.budgets}</p>
              <p className="text-sm text-muted-foreground">Budget</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Aksi</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {/* Export Data */}
          <Button
            variant="outline"
            className="w-full justify-start"
            onClick={handleExportAll}
            disabled={exporting}
          >
            <Download className="h-4 w-4 mr-3" />
            {exporting ? "Mengekspor..." : "Export Semua Transaksi (CSV)"}
          </Button>

          {/* Change Password */}
          <Dialog open={passwordDialogOpen} onOpenChange={setPasswordDialogOpen}>
            <DialogTrigger render={<Button variant="outline" className="w-full justify-start" />}>
              <Key className="h-4 w-4 mr-3" />
              Ubah Password
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Ubah Password</DialogTitle>
                <DialogDescription>
                  Masukkan password lama dan password baru Anda
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                {passwordError && (
                  <div className="p-3 bg-red-50 text-red-600 text-sm rounded-md">
                    {passwordError}
                  </div>
                )}
                <div>
                  <Label htmlFor="currentPassword">Password Saat Ini</Label>
                  <Input
                    id="currentPassword"
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="••••••••"
                  />
                </div>
                <div>
                  <Label htmlFor="newPassword">Password Baru</Label>
                  <Input
                    id="newPassword"
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="••••••••"
                  />
                </div>
                <div>
                  <Label htmlFor="confirmPassword">Konfirmasi Password Baru</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => {
                    setPasswordDialogOpen(false);
                    setPasswordError("");
                    setCurrentPassword("");
                    setNewPassword("");
                    setConfirmPassword("");
                  }}
                >
                  Batal
                </Button>
                <Button
                  onClick={handleChangePassword}
                  disabled={savingPassword}
                >
                  {savingPassword ? "Menyimpan..." : "Ubah Password"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Logout */}
          <Button
            variant="destructive"
            className="w-full justify-start"
            onClick={handleLogout}
          >
            <LogOut className="h-4 w-4 mr-3" />
            Keluar
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
