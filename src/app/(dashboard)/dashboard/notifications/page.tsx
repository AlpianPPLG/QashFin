"use client";

import { useEffect, useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { id } from "date-fns/locale";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Bell,
  BellOff,
  Check,
  CheckCheck,
  Trash2,
  AlertTriangle,
  TrendingUp,
  Target,
  Repeat,
  Info,
  PiggyBank,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Notification {
  id: string;
  type: string;
  title: string;
  message: string;
  data: Record<string, unknown> | null;
  isRead: boolean;
  readAt: string | null;
  createdAt: string;
}

const NOTIFICATION_ICONS: Record<string, React.ElementType> = {
  BUDGET_WARNING: AlertTriangle,
  BUDGET_EXCEEDED: AlertTriangle,
  SAVINGS_MODE_REMINDER: PiggyBank,
  GOAL_PROGRESS: TrendingUp,
  GOAL_COMPLETED: Target,
  RECURRING_DUE: Repeat,
  SYSTEM: Info,
};

const NOTIFICATION_COLORS: Record<string, string> = {
  BUDGET_WARNING: "text-yellow-500 bg-yellow-500/10",
  BUDGET_EXCEEDED: "text-red-500 bg-red-500/10",
  SAVINGS_MODE_REMINDER: "text-blue-500 bg-blue-500/10",
  GOAL_PROGRESS: "text-green-500 bg-green-500/10",
  GOAL_COMPLETED: "text-emerald-500 bg-emerald-500/10",
  RECURRING_DUE: "text-purple-500 bg-purple-500/10",
  SYSTEM: "text-gray-500 bg-gray-500/10",
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "unread" | "read">("all");
  const [unreadCount, setUnreadCount] = useState(0);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  useEffect(() => {
    async function fetchNotifications() {
      try {
        setLoading(true);
        const res = await fetch(`/api/notifications?status=${filter}`);
        if (res.ok) {
          const data = await res.json();
          setNotifications(data.data);
          setUnreadCount(data.unreadCount);
        }
      } catch (error) {
        console.error("Error fetching notifications:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchNotifications();
  }, [filter]);

  async function refetchNotifications() {
    try {
      const res = await fetch(`/api/notifications?status=${filter}`);
      if (res.ok) {
        const data = await res.json();
        setNotifications(data.data);
        setUnreadCount(data.unreadCount);
      }
    } catch (error) {
      console.error("Error fetching notifications:", error);
    } finally {
      setLoading(false);
    }
  }

  async function markAsRead(id: string) {
    try {
      setActionLoading(id);
      const res = await fetch(`/api/notifications/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isRead: true }),
      });

      if (res.ok) {
        refetchNotifications();
      }
    } catch (error) {
      console.error("Error marking as read:", error);
    } finally {
      setActionLoading(null);
    }
  }

  async function markAsUnread(id: string) {
    try {
      setActionLoading(id);
      const res = await fetch(`/api/notifications/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isRead: false }),
      });

      if (res.ok) {
        refetchNotifications();
      }
    } catch (error) {
      console.error("Error marking as unread:", error);
    } finally {
      setActionLoading(null);
    }
  }

  async function deleteNotification(id: string) {
    try {
      setActionLoading(id);
      const res = await fetch(`/api/notifications/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        refetchNotifications();
      }
    } catch (error) {
      console.error("Error deleting notification:", error);
    } finally {
      setActionLoading(null);
    }
  }

  async function markAllAsRead() {
    try {
      setActionLoading("all");
      const res = await fetch("/api/notifications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "markAllRead" }),
      });

      if (res.ok) {
        refetchNotifications();
      }
    } catch (error) {
      console.error("Error marking all as read:", error);
    } finally {
      setActionLoading(null);
    }
  }

  async function deleteAllRead() {
    try {
      setActionLoading("deleteAll");
      const res = await fetch("/api/notifications", {
        method: "DELETE",
      });

      if (res.ok) {
        refetchNotifications();
      }
    } catch (error) {
      console.error("Error deleting read notifications:", error);
    } finally {
      setActionLoading(null);
    }
  }

  function getIcon(type: string) {
    return NOTIFICATION_ICONS[type] || Info;
  }

  function getColorClass(type: string) {
    return NOTIFICATION_COLORS[type] || NOTIFICATION_COLORS.SYSTEM;
  }

  if (loading && notifications.length === 0) {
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
            <Bell className="h-6 w-6 text-primary" />
            Notifikasi
            {unreadCount > 0 && (
              <Badge variant="destructive" className="ml-2">
                {unreadCount} baru
              </Badge>
            )}
          </h1>
          <p className="text-muted-foreground">
            Pantau semua notifikasi dan peringatan keuangan Anda
          </p>
        </div>
        <div className="flex gap-2">
          {unreadCount > 0 && (
            <Button
              variant="outline"
              onClick={markAllAsRead}
              disabled={actionLoading === "all"}
            >
              <CheckCheck className="h-4 w-4 mr-2" />
              {actionLoading === "all" ? "Memproses..." : "Tandai Semua Dibaca"}
            </Button>
          )}
          <Button
            variant="outline"
            onClick={deleteAllRead}
            disabled={actionLoading === "deleteAll"}
          >
            <Trash2 className="h-4 w-4 mr-2" />
            {actionLoading === "deleteAll" ? "Menghapus..." : "Hapus yang Dibaca"}
          </Button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2">
        <Button
          variant={filter === "all" ? "default" : "outline"}
          size="sm"
          onClick={() => setFilter("all")}
        >
          Semua
        </Button>
        <Button
          variant={filter === "unread" ? "default" : "outline"}
          size="sm"
          onClick={() => setFilter("unread")}
        >
          Belum Dibaca
          {unreadCount > 0 && (
            <Badge variant="secondary" className="ml-2">
              {unreadCount}
            </Badge>
          )}
        </Button>
        <Button
          variant={filter === "read" ? "default" : "outline"}
          size="sm"
          onClick={() => setFilter("read")}
        >
          Sudah Dibaca
        </Button>
      </div>

      {/* Notifications List */}
      {notifications.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <BellOff className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-1">Tidak ada notifikasi</h3>
            <p className="text-muted-foreground">
              {filter === "unread"
                ? "Semua notifikasi sudah dibaca"
                : filter === "read"
                ? "Tidak ada notifikasi yang sudah dibaca"
                : "Belum ada notifikasi untuk ditampilkan"}
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {notifications.map((notification) => {
            const Icon = getIcon(notification.type);
            const colorClass = getColorClass(notification.type);
            const isLoading = actionLoading === notification.id;

            return (
              <Card
                key={notification.id}
                className={cn(
                  "transition-colors",
                  !notification.isRead && "border-primary/50 bg-primary/5"
                )}
              >
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    {/* Icon */}
                    <div className={cn("p-2 rounded-full h-fit", colorClass)}>
                      <Icon className="h-5 w-5" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3
                            className={cn(
                              "font-medium",
                              !notification.isRead && "font-semibold"
                            )}
                          >
                            {notification.title}
                          </h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            {notification.message}
                          </p>
                          <p className="text-xs text-muted-foreground mt-2">
                            {formatDistanceToNow(new Date(notification.createdAt), {
                              addSuffix: true,
                              locale: id,
                            })}
                          </p>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-1">
                          {!notification.isRead ? (
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => markAsRead(notification.id)}
                              disabled={isLoading}
                              title="Tandai sudah dibaca"
                            >
                              <Check className="h-4 w-4" />
                            </Button>
                          ) : (
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => markAsUnread(notification.id)}
                              disabled={isLoading}
                              title="Tandai belum dibaca"
                            >
                              <Bell className="h-4 w-4" />
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => deleteNotification(notification.id)}
                            disabled={isLoading}
                            title="Hapus notifikasi"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
