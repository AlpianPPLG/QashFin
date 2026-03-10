# 🎨 Frontend Architecture - QashFin

**Version**: 1.0  
**Date**: 10 Maret 2026  
**Status**: Planning

---

## 1. Architecture Overview

### High-Level Frontend Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                            App Layer                                    │
│  ┌───────────────────────────────────────────────────────────────────┐  │
│  │                      Next.js App Router                           │  │
│  │  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌────────────┐  │  │
│  │  │ app/        │ │ app/        │ │ app/        │ │ app/       │  │  │
│  │  │ (auth)/     │ │ (dashboard)/│ │ transactions│ │ budgets/   │  │  │
│  │  └─────────────┘ └─────────────┘ └─────────────┘ └────────────┘  │  │
│  └───────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                          Features Layer                                 │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐   │
│  │ features/    │ │ features/    │ │ features/    │ │ features/    │   │
│  │ auth/        │ │ transaction/ │ │ budget/      │ │ savings-mode/│   │
│  │ ├─components │ │ ├─components │ │ ├─components │ │ ├─components │   │
│  │ ├─hooks      │ │ ├─hooks      │ │ ├─hooks      │ │ ├─hooks      │   │
│  │ └─services   │ │ └─services   │ │ └─services   │ │ └─services   │   │
│  └──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘   │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                          Shared Layer                                   │
│  ┌──────────────────┐ ┌──────────────────┐ ┌──────────────────────────┐ │
│  │ components/ui/   │ │ lib/             │ │ context/                 │ │
│  │ (ShadCN)         │ │ (utils, api)     │ │ (global state)           │ │
│  └──────────────────┘ └──────────────────┘ └──────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────┘
```

### Layer Responsibilities

| Layer        | Purpose                | Examples                   |
| ------------ | ---------------------- | -------------------------- |
| **App**      | Routes, layouts, pages | `/app/dashboard/page.tsx`  |
| **Features** | Domain-specific logic  | Auth, Transactions, Budget |
| **Shared**   | Reusable components    | Button, Card, Input        |
| **Core**     | Utilities, configs     | API client, formatters     |

---

## 2. Technology Stack

### Core Technologies

```
Framework:      Next.js 14 (App Router)
Language:       TypeScript 5.x
UI Library:     ShadCN UI
Styling:        Tailwind CSS 3.x
State:          React Context API
Forms:          React Hook Form + Zod
Charts:         Recharts
Icons:          Lucide React
Date:           date-fns
HTTP:           Fetch API
```

### Package Dependencies

```json
{
  "dependencies": {
    "next": "^14",
    "react": "^18",
    "react-dom": "^18",

    "@radix-ui/react-dialog": "^1.x",
    "@radix-ui/react-dropdown-menu": "^2.x",
    "@radix-ui/react-select": "^2.x",
    "@radix-ui/react-toast": "^1.x",

    "tailwindcss": "^3.x",
    "tailwind-merge": "^2.x",
    "class-variance-authority": "^0.7.x",
    "clsx": "^2.x",

    "react-hook-form": "^7.x",
    "@hookform/resolvers": "^3.x",
    "zod": "^3.x",

    "recharts": "^2.x",
    "lucide-react": "^0.x",
    "date-fns": "^3.x"
  }
}
```

---

## 3. Directory Structure

### Complete Frontend Structure

```
src/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Authentication routes (grouped)
│   │   ├── login/
│   │   │   └── page.tsx
│   │   ├── register/
│   │   │   └── page.tsx
│   │   └── layout.tsx
│   │
│   ├── (dashboard)/              # Main app routes (grouped)
│   │   ├── layout.tsx            # Sidebar + Header
│   │   ├── page.tsx              # Dashboard home
│   │   ├── transactions/
│   │   │   ├── page.tsx
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   ├── budgets/
│   │   │   └── page.tsx
│   │   ├── analytics/
│   │   │   └── page.tsx
│   │   └── settings/
│   │       └── page.tsx
│   │
│   ├── api/                      # API Routes
│   │   ├── auth/
│   │   ├── transactions/
│   │   ├── budgets/
│   │   ├── categories/
│   │   └── analytics/
│   │
│   ├── layout.tsx               # Root layout
│   ├── loading.tsx              # Global loading
│   ├── error.tsx                # Global error
│   └── not-found.tsx            # 404 page
│
├── features/                     # Feature modules
│   ├── auth/
│   │   ├── components/
│   │   │   ├── LoginForm.tsx
│   │   │   └── RegisterForm.tsx
│   │   ├── hooks/
│   │   │   └── useAuth.ts
│   │   ├── services/
│   │   │   └── auth.service.ts
│   │   └── types/
│   │       └── auth.types.ts
│   │
│   ├── transaction/
│   │   ├── components/
│   │   │   ├── TransactionList.tsx
│   │   │   ├── TransactionCard.tsx
│   │   │   ├── TransactionForm.tsx
│   │   │   └── TransactionFilter.tsx
│   │   ├── hooks/
│   │   │   ├── useTransactions.ts
│   │   │   └── useCreateTransaction.ts
│   │   ├── services/
│   │   │   └── transaction.service.ts
│   │   └── types/
│   │       └── transaction.types.ts
│   │
│   ├── budget/
│   │   ├── components/
│   │   │   ├── BudgetOverview.tsx
│   │   │   ├── BudgetCard.tsx
│   │   │   ├── BudgetForm.tsx
│   │   │   └── BudgetProgress.tsx
│   │   ├── hooks/
│   │   │   └── useBudgets.ts
│   │   └── services/
│   │       └── budget.service.ts
│   │
│   ├── savings-mode/
│   │   ├── components/
│   │   │   ├── SavingsModeAlert.tsx
│   │   │   ├── SavingsModeStatus.tsx
│   │   │   └── DailyAllowance.tsx
│   │   └── hooks/
│   │       └── useSavingsMode.ts
│   │
│   └── analytics/
│       ├── components/
│       │   ├── ExpenseChart.tsx
│       │   ├── IncomeExpenseChart.tsx
│       │   ├── CategoryBreakdown.tsx
│       │   └── TrendChart.tsx
│       └── hooks/
│           └── useAnalytics.ts
│
├── components/                   # Shared components
│   ├── ui/                       # ShadCN components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   ├── input.tsx
│   │   ├── select.tsx
│   │   └── ...
│   │
│   ├── layout/                   # Layout components
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   ├── Footer.tsx
│   │   └── Container.tsx
│   │
│   └── common/                   # Common components
│       ├── Logo.tsx
│       ├── LoadingSpinner.tsx
│       ├── EmptyState.tsx
│       ├── ErrorMessage.tsx
│       └── ConfirmDialog.tsx
│
├── context/                      # Global state
│   ├── AuthContext.tsx
│   └── ThemeContext.tsx
│
├── hooks/                        # Global hooks
│   ├── useMediaQuery.ts
│   └── useLocalStorage.ts
│
├── lib/                          # Utilities
│   ├── api.ts                    # API client
│   ├── utils.ts                  # Helper functions
│   ├── format.ts                 # Formatters
│   ├── validation.ts             # Shared validation
│   └── constants.ts              # Constants
│
├── styles/                       # Global styles
│   └── globals.css
│
└── types/                        # Global types
    └── index.ts
```

---

## 4. Component Architecture

### 4.1 Component Classification

```
┌─────────────────────────────────────────────────────────────┐
│                      Page Components                        │
│  Server Components (RSC) - Data fetching, SEO              │
├─────────────────────────────────────────────────────────────┤
│                    Container Components                     │
│  Client Components - State management, event handlers       │
├─────────────────────────────────────────────────────────────┤
│                  Presentational Components                  │
│  Pure components - UI rendering, props only                 │
└─────────────────────────────────────────────────────────────┘
```

### 4.2 Component Types

| Type               | Responsibility             | Example                  |
| ------------------ | -------------------------- | ------------------------ |
| **Page**           | Route entry, data fetching | `page.tsx`               |
| **Layout**         | Page structure             | `layout.tsx`             |
| **Container**      | State, logic               | `TransactionList.tsx`    |
| **Presentational** | UI display                 | `TransactionCard.tsx`    |
| **UI**             | Base elements              | `Button.tsx`, `Card.tsx` |

### 4.3 Component Example

```tsx
// Presentational Component
// features/transaction/components/TransactionCard.tsx

import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency, formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Transaction } from "../types/transaction.types";

interface TransactionCardProps {
  transaction: Transaction;
  onClick?: () => void;
}

export function TransactionCard({
  transaction,
  onClick,
}: TransactionCardProps) {
  const isExpense = transaction.type === "EXPENSE";

  return (
    <Card
      className="cursor-pointer hover:shadow-md transition-shadow"
      onClick={onClick}
    >
      <CardContent className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ backgroundColor: `${transaction.category.color}20` }}
          >
            <span className="text-lg">{transaction.category.icon}</span>
          </div>
          <div>
            <p className="font-medium">{transaction.category.name}</p>
            <p className="text-sm text-muted-foreground">
              {formatDate(transaction.date)}
            </p>
          </div>
        </div>

        <span
          className={cn(
            "font-semibold",
            isExpense ? "text-red-500" : "text-green-500",
          )}
        >
          {isExpense ? "-" : "+"}
          {formatCurrency(transaction.amount)}
        </span>
      </CardContent>
    </Card>
  );
}
```

```tsx
// Container Component
// features/transaction/components/TransactionList.tsx

"use client";

import { useState } from "react";
import { useTransactions } from "../hooks/useTransactions";
import { TransactionCard } from "./TransactionCard";
import { TransactionFilter } from "./TransactionFilter";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { EmptyState } from "@/components/common/EmptyState";

export function TransactionList() {
  const [filters, setFilters] = useState({
    type: undefined,
    categoryId: undefined,
    startDate: undefined,
    endDate: undefined,
  });

  const { data, isLoading, error, hasNextPage, fetchNextPage } =
    useTransactions(filters);

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error.message} />;
  if (!data?.length) return <EmptyState message="Belum ada transaksi" />;

  return (
    <div className="space-y-4">
      <TransactionFilter filters={filters} onFilterChange={setFilters} />

      <div className="space-y-2">
        {data.map((transaction) => (
          <TransactionCard
            key={transaction.id}
            transaction={transaction}
            onClick={() => handleClick(transaction.id)}
          />
        ))}
      </div>

      {hasNextPage && (
        <Button
          variant="outline"
          onClick={() => fetchNextPage()}
          className="w-full"
        >
          Muat lebih banyak
        </Button>
      )}
    </div>
  );
}
```

---

## 5. State Management

### 5.1 State Strategy

```
┌──────────────────────────────────────────────────────────────┐
│                       State Types                            │
├──────────────────────────────────────────────────────────────┤
│ SERVER STATE    │ API data        │ React hooks + cache      │
├──────────────────────────────────────────────────────────────┤
│ GLOBAL STATE    │ Auth, Theme     │ React Context            │
├──────────────────────────────────────────────────────────────┤
│ LOCAL STATE     │ Form, UI        │ useState, useReducer     │
├──────────────────────────────────────────────────────────────┤
│ URL STATE       │ Filters, Pages  │ searchParams             │
└──────────────────────────────────────────────────────────────┘
```

### 5.2 Auth Context

```tsx
// context/AuthContext.tsx

"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { authService } from "@/features/auth/services/auth.service";

interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    checkAuth();
  }, []);

  async function checkAuth() {
    try {
      const token = localStorage.getItem("token");
      if (token) {
        const userData = await authService.me();
        setUser(userData);
      }
    } catch {
      localStorage.removeItem("token");
    } finally {
      setIsLoading(false);
    }
  }

  async function login(email: string, password: string) {
    const { token, user: userData } = await authService.login(email, password);
    localStorage.setItem("token", token);
    setUser(userData);
    router.push("/dashboard");
  }

  async function register(name: string, email: string, password: string) {
    const { token, user: userData } = await authService.register(
      name,
      email,
      password,
    );
    localStorage.setItem("token", token);
    setUser(userData);
    router.push("/dashboard");
  }

  function logout() {
    localStorage.removeItem("token");
    setUser(null);
    router.push("/login");
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
```

### 5.3 Custom Hooks for Data Fetching

```tsx
// features/transaction/hooks/useTransactions.ts

"use client";

import { useState, useEffect, useCallback } from "react";
import { transactionService } from "../services/transaction.service";
import type {
  Transaction,
  TransactionFilter,
} from "../types/transaction.types";

interface UseTransactionsResult {
  data: Transaction[];
  isLoading: boolean;
  error: Error | null;
  pagination: {
    page: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  } | null;
  fetchNextPage: () => void;
  refetch: () => void;
}

export function useTransactions(
  filters?: TransactionFilter,
): UseTransactionsResult {
  const [data, setData] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] =
    useState<UseTransactionsResult["pagination"]>(null);

  const fetchTransactions = useCallback(
    async (pageNum: number, append = false) => {
      try {
        setIsLoading(true);
        setError(null);

        const result = await transactionService.getAll({
          ...filters,
          page: pageNum,
        });

        setData((prev) => (append ? [...prev, ...result.data] : result.data));
        setPagination(result.pagination);
      } catch (err) {
        setError(err instanceof Error ? err : new Error("Unknown error"));
      } finally {
        setIsLoading(false);
      }
    },
    [filters],
  );

  useEffect(() => {
    setPage(1);
    fetchTransactions(1, false);
  }, [fetchTransactions]);

  const fetchNextPage = useCallback(() => {
    if (pagination?.hasNext) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchTransactions(nextPage, true);
    }
  }, [pagination, page, fetchTransactions]);

  const refetch = useCallback(() => {
    setPage(1);
    fetchTransactions(1, false);
  }, [fetchTransactions]);

  return {
    data,
    isLoading,
    error,
    pagination,
    fetchNextPage,
    refetch,
  };
}
```

---

## 6. API Layer

### 6.1 API Client

```tsx
// lib/api.ts

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '/api';

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
  details?: { field: string; message: string }[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

class ApiError extends Error {
  constructor(
    message: string,
    public statusCode: number,
    public errorCode?: string,
    public details?: { field: string; message: string }[]
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data: ApiResponse<T> = await response.json();

  if (!response.ok || !data.success) {
    throw new ApiError(
      data.message || 'Request failed',
      response.status,
      data.error,
      data.details
    );
  }

  return data;
}

export const api = {
  get: <T>(url: string) => request<T>(url, { method: 'GET' }),

  post: <T>(url: string, body: unknown) =>
    request<T>(url, { method: 'POST', body: JSON.stringify(body) }),

  put: <T>(url: string, body: unknown) =>
    request<T>(url, { method: 'PUT', body: JSON.stringify(body) }),

  patch: <T>(url: string, body: unknown) =>
    request<T>(url, { method: 'PATCH', body: JSON.stringify(body) }),

  delete: <T>(url: string) => request<T>(url, { method: 'DELETE' }),
};

export { ApiError };
```

### 6.2 Service Layer

```tsx
// features/transaction/services/transaction.service.ts

import { api } from "@/lib/api";
import type {
  Transaction,
  CreateTransactionData,
  TransactionFilter,
} from "../types/transaction.types";

interface TransactionListResponse {
  success: boolean;
  data: Transaction[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

interface TransactionResponse {
  success: boolean;
  data: Transaction;
}

export const transactionService = {
  async getAll(filters?: TransactionFilter): Promise<TransactionListResponse> {
    const params = new URLSearchParams();

    if (filters?.page) params.set("page", String(filters.page));
    if (filters?.limit) params.set("limit", String(filters.limit));
    if (filters?.type) params.set("type", filters.type);
    if (filters?.categoryId) params.set("categoryId", filters.categoryId);
    if (filters?.startDate) params.set("startDate", filters.startDate);
    if (filters?.endDate) params.set("endDate", filters.endDate);

    const query = params.toString();
    const url = `/transactions${query ? `?${query}` : ""}`;

    const response = await api.get<Transaction[]>(url);
    return response as unknown as TransactionListResponse;
  },

  async getById(id: string): Promise<Transaction> {
    const response = await api.get<Transaction>(`/transactions/${id}`);
    return response.data!;
  },

  async create(data: CreateTransactionData): Promise<Transaction> {
    const response = await api.post<Transaction>("/transactions", data);
    return response.data!;
  },

  async update(
    id: string,
    data: Partial<CreateTransactionData>,
  ): Promise<Transaction> {
    const response = await api.patch<Transaction>(`/transactions/${id}`, data);
    return response.data!;
  },

  async delete(id: string): Promise<void> {
    await api.delete(`/transactions/${id}`);
  },
};
```

---

## 7. Routing

### 7.1 Route Structure

```
Route Groups:
(auth)           - Authentication pages (no sidebar)
(dashboard)      - Main app pages (with sidebar)

Public Routes:
/login           - Login page
/register        - Registration page

Protected Routes:
/dashboard       - Dashboard home
/transactions    - Transaction list
/transactions/[id] - Transaction detail
/budgets         - Budget management
/analytics       - Analytics & reports
/settings        - User settings
```

### 7.2 Layout Implementation

```tsx
// app/(dashboard)/layout.tsx

import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { AuthGuard } from "@/components/common/AuthGuard";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <div className="flex h-screen bg-background">
        <Sidebar />
        <div className="flex flex-col flex-1 overflow-hidden">
          <Header />
          <main className="flex-1 overflow-y-auto p-6">{children}</main>
        </div>
      </div>
    </AuthGuard>
  );
}
```

### 7.3 Auth Guard

```tsx
// components/common/AuthGuard.tsx

"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { LoadingSpinner } from "./LoadingSpinner";

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/login");
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}
```

---

## 8. Form Handling

### 8.1 Form with React Hook Form + Zod

```tsx
// features/transaction/components/TransactionForm.tsx

"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useCategories } from "@/features/category/hooks/useCategories";

// Validation schema
const transactionSchema = z.object({
  amount: z.number().positive("Amount must be greater than 0"),
  type: z.enum(["INCOME", "EXPENSE"]),
  categoryId: z.string().min(1, "Category is required"),
  date: z.string().min(1, "Date is required"),
  description: z.string().max(255).optional(),
});

type TransactionFormData = z.infer<typeof transactionSchema>;

interface TransactionFormProps {
  initialData?: Partial<TransactionFormData>;
  onSubmit: (data: TransactionFormData) => Promise<void>;
  isLoading?: boolean;
}

export function TransactionForm({
  initialData,
  onSubmit,
  isLoading,
}: TransactionFormProps) {
  const { categories } = useCategories();

  const form = useForm<TransactionFormData>({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      amount: initialData?.amount ?? 0,
      type: initialData?.type ?? "EXPENSE",
      categoryId: initialData?.categoryId ?? "",
      date: initialData?.date ?? new Date().toISOString().split("T")[0],
      description: initialData?.description ?? "",
    },
  });

  const selectedType = form.watch("type");
  const filteredCategories =
    categories?.filter((c) => c.type === selectedType) ?? [];

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tipe Transaksi</FormLabel>
              <Select value={field.value} onValueChange={field.onChange}>
                <option value="EXPENSE">Pengeluaran</option>
                <option value="INCOME">Pemasukan</option>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="amount"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nominal</FormLabel>
              <Input
                type="number"
                placeholder="Masukkan nominal"
                {...field}
                onChange={(e) => field.onChange(Number(e.target.value))}
              />
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="categoryId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Kategori</FormLabel>
              <Select value={field.value} onValueChange={field.onChange}>
                <option value="">Pilih kategori</option>
                {filteredCategories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.icon} {cat.name}
                  </option>
                ))}
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="date"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tanggal</FormLabel>
              <Input type="date" {...field} />
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Catatan (opsional)</FormLabel>
              <Input placeholder="Tambahkan catatan" {...field} />
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? "Menyimpan..." : "Simpan"}
        </Button>
      </form>
    </Form>
  );
}
```

---

## 9. Error Handling

### 9.1 Error Boundary

```tsx
// app/error.tsx

"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
      <AlertCircle className="h-12 w-12 text-destructive" />
      <h2 className="text-xl font-semibold">Terjadi Kesalahan</h2>
      <p className="text-muted-foreground text-center max-w-md">
        Maaf, terjadi kesalahan yang tidak terduga. Silakan coba lagi.
      </p>
      <Button onClick={reset}>Coba Lagi</Button>
    </div>
  );
}
```

### 9.2 Loading State

```tsx
// app/loading.tsx

import { LoadingSpinner } from "@/components/common/LoadingSpinner";

export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <LoadingSpinner size="lg" />
    </div>
  );
}
```

---

## 10. Performance Optimization

### 10.1 Optimization Techniques

| Technique              | Implementation           | Purpose            |
| ---------------------- | ------------------------ | ------------------ |
| **Server Components**  | Default in App Router    | Reduce bundle size |
| **Dynamic Import**     | `next/dynamic`           | Code splitting     |
| **Image Optimization** | `next/image`             | Optimized images   |
| **Memoization**        | `useMemo`, `useCallback` | Prevent re-renders |
| **Suspense**           | React Suspense           | Streaming          |

### 10.2 Code Splitting Example

```tsx
// Lazy load heavy components
import dynamic from "next/dynamic";

const ExpenseChart = dynamic(
  () => import("@/features/analytics/components/ExpenseChart"),
  {
    loading: () => <ChartSkeleton />,
    ssr: false, // Disable SSR for client-only charts
  },
);
```

### 10.3 Memoization Example

```tsx
// Memoize expensive computations
const categoryTotals = useMemo(() => {
  return transactions.reduce(
    (acc, t) => {
      const key = t.category.id;
      acc[key] = (acc[key] || 0) + t.amount;
      return acc;
    },
    {} as Record<string, number>,
  );
}, [transactions]);

// Memoize callbacks
const handleFilterChange = useCallback((newFilters: FilterState) => {
  setFilters(newFilters);
}, []);
```

---

## 11. Accessibility

### 11.1 WCAG Compliance

- **Keyboard Navigation**: All interactive elements focusable
- **ARIA Labels**: Proper labeling for screen readers
- **Color Contrast**: Minimum 4.5:1 ratio
- **Focus Indicators**: Visible focus states
- **Skip Links**: Navigation shortcuts

### 11.2 Implementation Example

```tsx
// Accessible button with proper ARIA
<Button
  aria-label="Tambah transaksi baru"
  aria-describedby="add-transaction-help"
  onClick={handleAdd}
>
  <Plus className="h-4 w-4" />
  <span className="sr-only">Tambah</span>
</Button>

// Screen reader only text
<span id="add-transaction-help" className="sr-only">
  Klik untuk menambahkan transaksi pendapatan atau pengeluaran baru
</span>
```

---

## 12. Testing Strategy

### 12.1 Testing Approach

```
Unit Tests:        Components, hooks, utilities
Integration Tests: Feature workflows
E2E Tests:        Full user journeys
```

### 12.2 Component Test Example

```tsx
// features/transaction/components/__tests__/TransactionCard.test.tsx

import { render, screen, fireEvent } from "@testing-library/react";
import { TransactionCard } from "../TransactionCard";

const mockTransaction = {
  id: "1",
  amount: 50000,
  type: "EXPENSE" as const,
  date: "2026-03-10T00:00:00Z",
  category: {
    id: "1",
    name: "Food",
    icon: "🍔",
    color: "#FF5733",
  },
};

describe("TransactionCard", () => {
  it("renders transaction details correctly", () => {
    render(<TransactionCard transaction={mockTransaction} />);

    expect(screen.getByText("Food")).toBeInTheDocument();
    expect(screen.getByText("-Rp 50.000")).toBeInTheDocument();
    expect(screen.getByText("🍔")).toBeInTheDocument();
  });

  it("calls onClick when clicked", () => {
    const handleClick = jest.fn();
    render(
      <TransactionCard transaction={mockTransaction} onClick={handleClick} />,
    );

    fireEvent.click(screen.getByRole("article"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("shows positive amount for income", () => {
    const incomeTransaction = { ...mockTransaction, type: "INCOME" as const };
    render(<TransactionCard transaction={incomeTransaction} />);

    expect(screen.getByText("+Rp 50.000")).toBeInTheDocument();
  });
});
```

---

_Dokumen ini adalah bagian dari dokumentasi QashFin Project._
