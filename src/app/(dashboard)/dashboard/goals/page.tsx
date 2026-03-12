"use client";

import { useEffect, useState } from "react";
import { format } from "date-fns";
import { id } from "date-fns/locale";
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
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Target,
  Plus,
  Wallet,
  Calendar,
  TrendingUp,
  CheckCircle2,
  Trash2,
  Edit,
  PiggyBank,
} from "lucide-react";

interface FinancialGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string | null;
  icon: string;
  color: string;
  isCompleted: boolean;
  completedAt: string | null;
  progress: number;
  remaining: number;
  daysRemaining: number | null;
  createdAt: string;
}

interface GoalsSummary {
  totalGoals: number;
  activeGoals: number;
  completedGoals: number;
  totalTarget: number;
  totalSaved: number;
  overallProgress: number;
}

const GOAL_ICONS = ["🎯", "🏠", "🚗", "✈️", "💍", "📱", "💻", "🎓", "💰", "🏥"];
const GOAL_COLORS = [
  "#10b981", "#3b82f6", "#8b5cf6", "#f59e0b", "#ef4444",
  "#ec4899", "#06b6d4", "#84cc16", "#f97316", "#6366f1",
];

export default function GoalsPage() {
  const [goals, setGoals] = useState<FinancialGoal[]>([]);
  const [summary, setSummary] = useState<GoalsSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "active" | "completed">("active");

  // Create dialog
  const [createOpen, setCreateOpen] = useState(false);
  const [creating, setCreating] = useState(false);
  const [newGoal, setNewGoal] = useState({
    name: "",
    targetAmount: "",
    deadline: "",
    icon: "🎯",
    color: "#10b981",
  });

  // Contribute dialog
  const [contributeOpen, setContributeOpen] = useState(false);
  const [contributing, setContributing] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<FinancialGoal | null>(null);
  const [contributeAmount, setContributeAmount] = useState("");

  // Edit dialog
  const [editOpen, setEditOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editGoal, setEditGoal] = useState({
    name: "",
    targetAmount: "",
    deadline: "",
    icon: "🎯",
    color: "#10b981",
  });

  // Delete dialog
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchGoals();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  async function fetchGoals() {
    try {
      setLoading(true);
      const res = await fetch(`/api/goals?status=${filter}`);
      if (res.ok) {
        const data = await res.json();
        setGoals(data.data);
        setSummary(data.summary);
      }
    } catch (error) {
      console.error("Error fetching goals:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleCreate() {
    if (!newGoal.name.trim() || !newGoal.targetAmount) return;

    try {
      setCreating(true);
      const res = await fetch("/api/goals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newGoal.name.trim(),
          targetAmount: parseInt(newGoal.targetAmount),
          deadline: newGoal.deadline || null,
          icon: newGoal.icon,
          color: newGoal.color,
        }),
      });

      if (res.ok) {
        setCreateOpen(false);
        setNewGoal({
          name: "",
          targetAmount: "",
          deadline: "",
          icon: "🎯",
          color: "#10b981",
        });
        fetchGoals();
      }
    } catch (error) {
      console.error("Error creating goal:", error);
    } finally {
      setCreating(false);
    }
  }

  async function handleContribute() {
    if (!selectedGoal || !contributeAmount) return;

    try {
      setContributing(true);
      const res = await fetch(`/api/goals/${selectedGoal.id}/contribute`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: parseInt(contributeAmount),
        }),
      });

      if (res.ok) {
        setContributeOpen(false);
        setContributeAmount("");
        setSelectedGoal(null);
        fetchGoals();
      }
    } catch (error) {
      console.error("Error contributing:", error);
    } finally {
      setContributing(false);
    }
  }

  async function handleEdit() {
    if (!selectedGoal || !editGoal.name.trim() || !editGoal.targetAmount) return;

    try {
      setEditing(true);
      const res = await fetch(`/api/goals/${selectedGoal.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: editGoal.name.trim(),
          targetAmount: parseInt(editGoal.targetAmount),
          deadline: editGoal.deadline || null,
          icon: editGoal.icon,
          color: editGoal.color,
        }),
      });

      if (res.ok) {
        setEditOpen(false);
        setSelectedGoal(null);
        fetchGoals();
      }
    } catch (error) {
      console.error("Error editing goal:", error);
    } finally {
      setEditing(false);
    }
  }

  async function handleDelete() {
    if (!selectedGoal) return;

    try {
      setDeleting(true);
      const res = await fetch(`/api/goals/${selectedGoal.id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setDeleteOpen(false);
        setSelectedGoal(null);
        fetchGoals();
      }
    } catch (error) {
      console.error("Error deleting goal:", error);
    } finally {
      setDeleting(false);
    }
  }

  function openContributeDialog(goal: FinancialGoal) {
    setSelectedGoal(goal);
    setContributeAmount("");
    setContributeOpen(true);
  }

  function openEditDialog(goal: FinancialGoal) {
    setSelectedGoal(goal);
    setEditGoal({
      name: goal.name,
      targetAmount: goal.targetAmount.toString(),
      deadline: goal.deadline ? goal.deadline.split("T")[0] : "",
      icon: goal.icon,
      color: goal.color,
    });
    setEditOpen(true);
  }

  function openDeleteDialog(goal: FinancialGoal) {
    setSelectedGoal(goal);
    setDeleteOpen(true);
  }

  function formatCurrency(amount: number) {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  }

  if (loading && goals.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-100">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Target className="h-6 w-6 text-primary" />
            Target Keuangan
          </h1>
          <p className="text-muted-foreground">
            Pantau dan kelola target keuangan Anda
          </p>
        </div>
        <Button onClick={() => setCreateOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Target Baru
        </Button>
      </div>

      {/* Summary Cards */}
      {summary && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Target className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Target</p>
                  <p className="text-xl font-bold">{summary.totalGoals}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-yellow-500/10">
                  <TrendingUp className="h-5 w-5 text-yellow-500" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Aktif</p>
                  <p className="text-xl font-bold">{summary.activeGoals}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-green-500/10">
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Tercapai</p>
                  <p className="text-xl font-bold">{summary.completedGoals}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-500/10">
                  <PiggyBank className="h-5 w-5 text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Progress</p>
                  <p className="text-xl font-bold">{summary.overallProgress}%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex gap-2">
        <Button
          variant={filter === "active" ? "default" : "outline"}
          size="sm"
          onClick={() => setFilter("active")}
        >
          Aktif
        </Button>
        <Button
          variant={filter === "completed" ? "default" : "outline"}
          size="sm"
          onClick={() => setFilter("completed")}
        >
          Tercapai
        </Button>
        <Button
          variant={filter === "all" ? "default" : "outline"}
          size="sm"
          onClick={() => setFilter("all")}
        >
          Semua
        </Button>
      </div>

      {/* Goals List */}
      {goals.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Target className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-1">Belum ada target</h3>
            <p className="text-muted-foreground mb-4">
              {filter === "active"
                ? "Buat target keuangan baru untuk mulai menabung"
                : filter === "completed"
                ? "Belum ada target yang tercapai"
                : "Buat target keuangan pertama Anda"}
            </p>
            {filter !== "completed" && (
              <Button onClick={() => setCreateOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Buat Target
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {goals.map((goal) => (
            <Card key={goal.id} className="overflow-hidden">
              <div 
                className="h-1" 
                style={{ backgroundColor: goal.color }}
              />
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{goal.icon}</span>
                    <div>
                      <CardTitle className="text-lg">{goal.name}</CardTitle>
                      {goal.deadline && (
                        <CardDescription className="flex items-center gap-1 mt-1">
                          <Calendar className="h-3 w-3" />
                          {format(new Date(goal.deadline), "d MMMM yyyy", { locale: id })}
                          {goal.daysRemaining !== null && !goal.isCompleted && (
                            <Badge 
                              variant={goal.daysRemaining <= 7 ? "destructive" : "secondary"}
                              className="ml-2"
                            >
                              {goal.daysRemaining > 0 
                                ? `${goal.daysRemaining} hari lagi`
                                : goal.daysRemaining === 0
                                ? "Hari ini"
                                : "Terlewat"}
                            </Badge>
                          )}
                        </CardDescription>
                      )}
                    </div>
                  </div>
                  {goal.isCompleted && (
                    <Badge variant="default" className="bg-green-500">
                      <CheckCircle2 className="h-3 w-3 mr-1" />
                      Tercapai
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium">{goal.progress}%</span>
                  </div>
                  <Progress value={goal.progress} className="h-2" />
                </div>

                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-muted-foreground">Terkumpul</p>
                    <p className="font-semibold" style={{ color: goal.color }}>
                      {formatCurrency(goal.currentAmount)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Target</p>
                    <p className="font-semibold">{formatCurrency(goal.targetAmount)}</p>
                  </div>
                </div>

                {!goal.isCompleted && (
                  <p className="text-sm text-muted-foreground">
                    Kurang {formatCurrency(goal.remaining)} lagi
                  </p>
                )}

                <div className="flex gap-2 pt-2">
                  {!goal.isCompleted && (
                    <Button 
                      className="flex-1"
                      onClick={() => openContributeDialog(goal)}
                    >
                      <Wallet className="h-4 w-4 mr-2" />
                      Tambah Dana
                    </Button>
                  )}
                  <Button 
                    variant="outline" 
                    size="icon"
                    onClick={() => openEditDialog(goal)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="icon"
                    onClick={() => openDeleteDialog(goal)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Create Dialog */}
      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Target Keuangan Baru</DialogTitle>
            <DialogDescription>
              Buat target keuangan untuk mulai menabung
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="name">Nama Target</Label>
              <Input
                id="name"
                value={newGoal.name}
                onChange={(e) => setNewGoal({ ...newGoal, name: e.target.value })}
                placeholder="Contoh: Dana Darurat"
              />
            </div>
            <div>
              <Label htmlFor="targetAmount">Target Jumlah</Label>
              <Input
                id="targetAmount"
                type="number"
                value={newGoal.targetAmount}
                onChange={(e) => setNewGoal({ ...newGoal, targetAmount: e.target.value })}
                placeholder="10000000"
              />
            </div>
            <div>
              <Label htmlFor="deadline">Deadline (Opsional)</Label>
              <Input
                id="deadline"
                type="date"
                value={newGoal.deadline}
                onChange={(e) => setNewGoal({ ...newGoal, deadline: e.target.value })}
              />
            </div>
            <div>
              <Label>Icon</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {GOAL_ICONS.map((icon) => (
                  <button
                    key={icon}
                    type="button"
                    className={`p-2 rounded-lg border-2 text-xl transition-colors ${
                      newGoal.icon === icon
                        ? "border-primary bg-primary/10"
                        : "border-transparent hover:bg-muted"
                    }`}
                    onClick={() => setNewGoal({ ...newGoal, icon })}
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <Label>Warna</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {GOAL_COLORS.map((color) => (
                  <button
                    key={color}
                    type="button"
                    className={`w-8 h-8 rounded-full border-2 transition-transform ${
                      newGoal.color === color
                        ? "border-foreground scale-110"
                        : "border-transparent"
                    }`}
                    style={{ backgroundColor: color }}
                    onClick={() => setNewGoal({ ...newGoal, color })}
                  />
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCreateOpen(false)}>
              Batal
            </Button>
            <Button onClick={handleCreate} disabled={creating || !newGoal.name.trim() || !newGoal.targetAmount}>
              {creating ? "Membuat..." : "Buat Target"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Contribute Dialog */}
      <Dialog open={contributeOpen} onOpenChange={setContributeOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Tambah Dana</DialogTitle>
            <DialogDescription>
              Tambah dana ke target &quot;{selectedGoal?.name}&quot;
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            {selectedGoal && (
              <div className="p-4 bg-muted rounded-lg">
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Terkumpul</span>
                  <span className="font-medium">{formatCurrency(selectedGoal.currentAmount)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Kurang</span>
                  <span className="font-medium text-primary">{formatCurrency(selectedGoal.remaining)}</span>
                </div>
              </div>
            )}
            <div>
              <Label htmlFor="contributeAmount">Jumlah</Label>
              <Input
                id="contributeAmount"
                type="number"
                value={contributeAmount}
                onChange={(e) => setContributeAmount(e.target.value)}
                placeholder="100000"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setContributeOpen(false)}>
              Batal
            </Button>
            <Button onClick={handleContribute} disabled={contributing || !contributeAmount}>
              {contributing ? "Menambahkan..." : "Tambah Dana"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Target</DialogTitle>
            <DialogDescription>
              Ubah detail target keuangan
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="editName">Nama Target</Label>
              <Input
                id="editName"
                value={editGoal.name}
                onChange={(e) => setEditGoal({ ...editGoal, name: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="editTargetAmount">Target Jumlah</Label>
              <Input
                id="editTargetAmount"
                type="number"
                value={editGoal.targetAmount}
                onChange={(e) => setEditGoal({ ...editGoal, targetAmount: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="editDeadline">Deadline (Opsional)</Label>
              <Input
                id="editDeadline"
                type="date"
                value={editGoal.deadline}
                onChange={(e) => setEditGoal({ ...editGoal, deadline: e.target.value })}
              />
            </div>
            <div>
              <Label>Icon</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {GOAL_ICONS.map((icon) => (
                  <button
                    key={icon}
                    type="button"
                    className={`p-2 rounded-lg border-2 text-xl transition-colors ${
                      editGoal.icon === icon
                        ? "border-primary bg-primary/10"
                        : "border-transparent hover:bg-muted"
                    }`}
                    onClick={() => setEditGoal({ ...editGoal, icon })}
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <Label>Warna</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {GOAL_COLORS.map((color) => (
                  <button
                    key={color}
                    type="button"
                    className={`w-8 h-8 rounded-full border-2 transition-transform ${
                      editGoal.color === color
                        ? "border-foreground scale-110"
                        : "border-transparent"
                    }`}
                    style={{ backgroundColor: color }}
                    onClick={() => setEditGoal({ ...editGoal, color })}
                  />
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditOpen(false)}>
              Batal
            </Button>
            <Button onClick={handleEdit} disabled={editing || !editGoal.name.trim() || !editGoal.targetAmount}>
              {editing ? "Menyimpan..." : "Simpan"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Hapus Target</DialogTitle>
            <DialogDescription>
              Apakah Anda yakin ingin menghapus target &quot;{selectedGoal?.name}&quot;? 
              Tindakan ini tidak dapat dibatalkan.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteOpen(false)}>
              Batal
            </Button>
            <Button variant="destructive" onClick={handleDelete} disabled={deleting}>
              {deleting ? "Menghapus..." : "Hapus"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
