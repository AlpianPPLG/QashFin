import { z } from "zod";

// Auth Schemas
export const registerSchema = z.object({
  name: z
    .string()
    .min(2, "Nama minimal 2 karakter")
    .max(100, "Nama maksimal 100 karakter"),
  email: z.string().email("Format email tidak valid"),
  password: z
    .string()
    .min(8, "Password minimal 8 karakter")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      "Password harus mengandung huruf besar, huruf kecil, dan angka"
    ),
});

export const loginSchema = z.object({
  email: z.string().email("Format email tidak valid"),
  password: z.string().min(1, "Password wajib diisi"),
});

export const updateProfileSchema = z.object({
  name: z
    .string()
    .min(2, "Nama minimal 2 karakter")
    .max(100, "Nama maksimal 100 karakter")
    .optional(),
  monthlyIncome: z.number().min(0, "Pendapatan tidak boleh negatif").optional(),
  savingsTarget: z
    .number()
    .min(0, "Target tabungan minimal 0%")
    .max(100, "Target tabungan maksimal 100%")
    .optional(),
});

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Password saat ini wajib diisi"),
    newPassword: z
      .string()
      .min(8, "Password baru minimal 8 karakter")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        "Password harus mengandung huruf besar, huruf kecil, dan angka"
      ),
    confirmPassword: z.string().min(1, "Konfirmasi password wajib diisi"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Konfirmasi password tidak cocok",
    path: ["confirmPassword"],
  });

// Transaction Schemas
export const createTransactionSchema = z.object({
  amount: z.number().positive("Jumlah harus lebih dari 0"),
  type: z.enum(["INCOME", "EXPENSE"], {
    message: "Tipe transaksi tidak valid",
  }),
  categoryId: z.string().min(1, "Kategori wajib dipilih"),
  description: z
    .string()
    .max(255, "Deskripsi maksimal 255 karakter")
    .optional(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Format tanggal tidak valid"),
  isNonEssential: z.boolean().optional().default(false),
});

export const updateTransactionSchema = createTransactionSchema.partial();

// Budget Schemas
export const createBudgetSchema = z.object({
  categoryId: z.string().min(1, "Kategori wajib dipilih"),
  amount: z.number().positive("Jumlah budget harus lebih dari 0"),
  period: z.string().regex(/^\d{4}-\d{2}-01$/, "Format periode tidak valid"),
  warningAt: z
    .number()
    .min(1, "Peringatan minimal 1%")
    .max(100, "Peringatan maksimal 100%")
    .optional()
    .default(80),
});

export const updateBudgetSchema = createBudgetSchema.partial().extend({
  spent: z.number().min(0, "Spent tidak boleh negatif").optional(),
});

// Savings Mode Schemas
export const updateSavingsModeSchema = z.object({
  threshold: z.number().min(0, "Threshold tidak boleh negatif").optional(),
  dailyAllowance: z.number().min(0, "Allowance tidak boleh negatif").optional(),
});

// Query Schemas
export const paginationSchema = z.object({
  page: z.coerce.number().min(1).optional().default(1),
  limit: z.coerce.number().min(1).max(100).optional().default(20),
});

export const transactionFilterSchema = paginationSchema.extend({
  type: z.enum(["INCOME", "EXPENSE"]).optional(),
  categoryId: z.string().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  search: z.string().optional(),
});

// Type exports
export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
export type CreateTransactionInput = z.infer<typeof createTransactionSchema>;
export type UpdateTransactionInput = z.infer<typeof updateTransactionSchema>;
export type CreateBudgetInput = z.infer<typeof createBudgetSchema>;
export type UpdateBudgetInput = z.infer<typeof updateBudgetSchema>;
export type UpdateSavingsModeInput = z.infer<typeof updateSavingsModeSchema>;
export type PaginationInput = z.infer<typeof paginationSchema>;
export type TransactionFilterInput = z.infer<typeof transactionFilterSchema>;
