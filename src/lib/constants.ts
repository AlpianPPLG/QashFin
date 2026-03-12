// Application Constants

export const APP_NAME = "QashFin";
export const APP_DESCRIPTION = "Aplikasi Pengelola Keuangan Pribadi";

// API Constants
export const API_BASE_URL = "/api";

// Auth Constants
export const TOKEN_KEY = "qashfin_token";
export const USER_KEY = "qashfin_user";

// Pagination
export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;

// Budget Thresholds
export const BUDGET_WARNING_THRESHOLD = 80;
export const BUDGET_DANGER_THRESHOLD = 100;

// Savings Mode
export const DEFAULT_SAVINGS_THRESHOLD = 500000;
export const DEFAULT_DAILY_ALLOWANCE = 100000;

// Default Income Categories
export const INCOME_CATEGORIES = [
  { name: "Gaji", icon: "💼", color: "#22c55e", isEssential: true },
  { name: "Bonus", icon: "🎁", color: "#16a34a", isEssential: false },
  { name: "Investasi", icon: "📈", color: "#3b82f6", isEssential: false },
  { name: "Freelance", icon: "💻", color: "#8b5cf6", isEssential: false },
  { name: "Gift", icon: "🎀", color: "#ec4899", isEssential: false },
  { name: "Lainnya", icon: "📝", color: "#6b7280", isEssential: false },
] as const;

// Default Expense Categories
export const EXPENSE_CATEGORIES = [
  { name: "Makanan", icon: "🍔", color: "#f97316", isEssential: true },
  { name: "Transportasi", icon: "🚗", color: "#3b82f6", isEssential: true },
  { name: "Belanja", icon: "🛍️", color: "#ec4899", isEssential: false },
  { name: "Hiburan", icon: "🎬", color: "#8b5cf6", isEssential: false },
  { name: "Tagihan", icon: "📄", color: "#ef4444", isEssential: true },
  { name: "Kesehatan", icon: "⚕️", color: "#22c55e", isEssential: true },
  { name: "Pendidikan", icon: "📚", color: "#6366f1", isEssential: true },
  { name: "Lainnya", icon: "📝", color: "#6b7280", isEssential: false },
] as const;

// Navigation Items
export const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: "LayoutDashboard" },
  { href: "/transactions", label: "Transaksi", icon: "ArrowRightLeft" },
  { href: "/budget", label: "Budget", icon: "Wallet" },
  { href: "/analytics", label: "Analitik", icon: "BarChart3" },
  { href: "/savings-mode", label: "Mode Hemat", icon: "PiggyBank" },
  { href: "/settings", label: "Pengaturan", icon: "Settings" },
] as const;

// Chart Colors
export const CHART_COLORS = [
  "#0ea5e9", // Primary blue
  "#22c55e", // Green
  "#f59e0b", // Amber
  "#ef4444", // Red
  "#8b5cf6", // Purple
  "#ec4899", // Pink
  "#06b6d4", // Cyan
  "#f97316", // Orange
];

// Date Formats
export const DATE_FORMAT = {
  DISPLAY: "d MMM yyyy",
  DISPLAY_FULL: "d MMMM yyyy",
  DISPLAY_WITH_DAY: "EEEE, d MMMM yyyy",
  API: "yyyy-MM-dd",
  MONTH: "MMMM yyyy",
  SHORT: "d/M/yy",
} as const;

// Error Messages
export const ERROR_MESSAGES = {
  GENERIC: "Terjadi kesalahan. Silakan coba lagi.",
  NETWORK: "Gagal terhubung ke server. Periksa koneksi internet Anda.",
  UNAUTHORIZED: "Sesi Anda telah berakhir. Silakan login kembali.",
  FORBIDDEN: "Anda tidak memiliki akses untuk melakukan aksi ini.",
  NOT_FOUND: "Data yang dicari tidak ditemukan.",
  VALIDATION: "Data yang dimasukkan tidak valid.",
} as const;

// Success Messages
export const SUCCESS_MESSAGES = {
  TRANSACTION_CREATED: "Transaksi berhasil ditambahkan",
  TRANSACTION_UPDATED: "Transaksi berhasil diperbarui",
  TRANSACTION_DELETED: "Transaksi berhasil dihapus",
  BUDGET_CREATED: "Budget berhasil dibuat",
  BUDGET_UPDATED: "Budget berhasil diperbarui",
  BUDGET_DELETED: "Budget berhasil dihapus",
  PROFILE_UPDATED: "Profil berhasil diperbarui",
  PASSWORD_CHANGED: "Password berhasil diubah",
  SAVINGS_MODE_TOGGLED: "Mode hemat berhasil diubah",
} as const;
