# 📂 Project Structure Documentation (PSD) - QashFin

**Version**: 1.0  
**Date**: 10 Maret 2026  
**Status**: Planning

---

## Overview

Struktur folder proyek QashFin mengikuti **Feature-Sliced Design (FSD)** yang dikombinasikan dengan konvensi **Next.js App Router**. Arsitektur ini dipilih karena:

1. **Scalability** - Mudah menambah fitur baru tanpa mengubah struktur existing
2. **Maintainability** - Code terorganisir berdasarkan fitur, bukan tipe file
3. **Team Collaboration** - Tim dapat bekerja pada fitur berbeda tanpa konflik
4. **Industry Standard** - Mengikuti best practices modern frontend development

---

## Directory Structure

```
qashfin/
├── 📁 docs/                          # Documentation
│   └── *.md                          # Markdown documentation files
│
├── 📁 public/                        # Static Assets
│   ├── 📁 icons/                     # App icons, favicons
│   ├── 📁 images/                    # Static images
│   └── 📁 fonts/                     # Custom fonts (if any)
│
├── 📁 sql/                           # Database Scripts
│   └── database.sql                  # MySQL schema script
│
├── 📁 prisma/                        # Prisma ORM
│   ├── schema.prisma                 # Database schema definition
│   ├── seed.ts                       # Database seeding script
│   └── 📁 migrations/                # Database migrations
│
├── 📁 src/                           # Source Code
│   │
│   ├── 📁 app/                       # Next.js App Router
│   │   ├── layout.tsx                # Root layout
│   │   ├── page.tsx                  # Landing page (/)
│   │   ├── loading.tsx               # Global loading state
│   │   ├── error.tsx                 # Global error boundary
│   │   ├── not-found.tsx             # 404 page
│   │   │
│   │   ├── 📁 (auth)/                # Auth route group
│   │   │   ├── login/
│   │   │   │   └── page.tsx          # /login
│   │   │   └── register/
│   │   │       └── page.tsx          # /register
│   │   │
│   │   ├── 📁 (dashboard)/           # Dashboard route group
│   │   │   ├── layout.tsx            # Dashboard layout (sidebar, header)
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx          # /dashboard
│   │   │   ├── transactions/
│   │   │   │   ├── page.tsx          # /transactions
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx      # /transactions/:id
│   │   │   ├── budget/
│   │   │   │   └── page.tsx          # /budget
│   │   │   ├── analytics/
│   │   │   │   └── page.tsx          # /analytics
│   │   │   ├── savings-mode/
│   │   │   │   └── page.tsx          # /savings-mode
│   │   │   └── settings/
│   │   │       └── page.tsx          # /settings
│   │   │
│   │   └── 📁 api/                   # API Routes
│   │       ├── 📁 auth/
│   │       │   ├── register/
│   │       │   │   └── route.ts      # POST /api/auth/register
│   │       │   ├── login/
│   │       │   │   └── route.ts      # POST /api/auth/login
│   │       │   ├── logout/
│   │       │   │   └── route.ts      # POST /api/auth/logout
│   │       │   └── me/
│   │       │       └── route.ts      # GET /api/auth/me
│   │       │
│   │       ├── 📁 transactions/
│   │       │   ├── route.ts          # GET, POST /api/transactions
│   │       │   └── [id]/
│   │       │       └── route.ts      # GET, PUT, DELETE /api/transactions/:id
│   │       │
│   │       ├── 📁 categories/
│   │       │   └── route.ts          # GET /api/categories
│   │       │
│   │       ├── 📁 budgets/
│   │       │   ├── route.ts          # GET, POST /api/budgets
│   │       │   └── [id]/
│   │       │       └── route.ts      # PUT, DELETE /api/budgets/:id
│   │       │
│   │       ├── 📁 analytics/
│   │       │   ├── summary/
│   │       │   │   └── route.ts      # GET /api/analytics/summary
│   │       │   └── trends/
│   │       │       └── route.ts      # GET /api/analytics/trends
│   │       │
│   │       └── 📁 savings-mode/
│   │           ├── status/
│   │           │   └── route.ts      # GET /api/savings-mode/status
│   │           └── toggle/
│   │               └── route.ts      # POST /api/savings-mode/toggle
│   │
│   ├── 📁 components/                # UI Components
│   │   │
│   │   ├── 📁 ui/                    # Base UI Components (Atoms)
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── label.tsx
│   │   │   ├── select.tsx
│   │   │   ├── card.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── avatar.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── dropdown-menu.tsx
│   │   │   ├── toast.tsx
│   │   │   ├── skeleton.tsx
│   │   │   ├── spinner.tsx
│   │   │   ├── progress.tsx
│   │   │   └── index.ts              # Barrel export
│   │   │
│   │   ├── 📁 forms/                 # Form Components (Molecules)
│   │   │   ├── form-field.tsx
│   │   │   ├── login-form.tsx
│   │   │   ├── register-form.tsx
│   │   │   ├── transaction-form.tsx
│   │   │   ├── budget-form.tsx
│   │   │   └── index.ts
│   │   │
│   │   ├── 📁 layout/                # Layout Components
│   │   │   ├── header.tsx
│   │   │   ├── sidebar.tsx
│   │   │   ├── footer.tsx
│   │   │   ├── mobile-nav.tsx
│   │   │   ├── page-header.tsx
│   │   │   └── index.ts
│   │   │
│   │   ├── 📁 dashboard/             # Dashboard-specific Components
│   │   │   ├── balance-card.tsx
│   │   │   ├── summary-cards.tsx
│   │   │   ├── recent-transactions.tsx
│   │   │   ├── budget-overview.tsx
│   │   │   ├── savings-mode-banner.tsx
│   │   │   ├── quick-actions.tsx
│   │   │   └── index.ts
│   │   │
│   │   ├── 📁 transactions/          # Transaction Components
│   │   │   ├── transaction-list.tsx
│   │   │   ├── transaction-item.tsx
│   │   │   ├── transaction-modal.tsx
│   │   │   ├── transaction-filters.tsx
│   │   │   └── index.ts
│   │   │
│   │   ├── 📁 budget/                # Budget Components
│   │   │   ├── budget-card.tsx
│   │   │   ├── budget-progress.tsx
│   │   │   ├── budget-alert.tsx
│   │   │   ├── category-budget-list.tsx
│   │   │   └── index.ts
│   │   │
│   │   ├── 📁 analytics/             # Analytics Components
│   │   │   ├── expense-pie-chart.tsx
│   │   │   ├── spending-trend-chart.tsx
│   │   │   ├── income-vs-expense.tsx
│   │   │   ├── category-breakdown.tsx
│   │   │   ├── non-essential-recap.tsx
│   │   │   └── index.ts
│   │   │
│   │   └── 📁 savings-mode/          # Savings Mode Components
│   │       ├── savings-mode-card.tsx
│   │       ├── daily-allowance.tsx
│   │       ├── restricted-warning.tsx
│   │       ├── recovery-progress.tsx
│   │       └── index.ts
│   │
│   ├── 📁 features/                  # Feature Modules (Business Logic)
│   │   │
│   │   ├── 📁 auth/
│   │   │   ├── hooks/
│   │   │   │   └── use-auth.ts
│   │   │   ├── services/
│   │   │   │   └── auth-service.ts
│   │   │   ├── types/
│   │   │   │   └── auth.types.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── 📁 transactions/
│   │   │   ├── hooks/
│   │   │   │   ├── use-transactions.ts
│   │   │   │   └── use-transaction.ts
│   │   │   ├── services/
│   │   │   │   └── transaction-service.ts
│   │   │   ├── types/
│   │   │   │   └── transaction.types.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── 📁 budget/
│   │   │   ├── hooks/
│   │   │   │   └── use-budget.ts
│   │   │   ├── services/
│   │   │   │   └── budget-service.ts
│   │   │   ├── types/
│   │   │   │   └── budget.types.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── 📁 analytics/
│   │   │   ├── hooks/
│   │   │   │   └── use-analytics.ts
│   │   │   ├── services/
│   │   │   │   └── analytics-service.ts
│   │   │   ├── types/
│   │   │   │   └── analytics.types.ts
│   │   │   └── index.ts
│   │   │
│   │   └── 📁 savings-mode/
│   │       ├── hooks/
│   │       │   └── use-savings-mode.ts
│   │       ├── services/
│   │       │   └── savings-mode-service.ts
│   │       ├── types/
│   │       │   └── savings-mode.types.ts
│   │       └── index.ts
│   │
│   ├── 📁 lib/                       # Utilities & Configurations
│   │   ├── prisma.ts                 # Prisma client instance
│   │   ├── auth.ts                   # JWT utilities
│   │   ├── api.ts                    # API client (fetch wrapper)
│   │   ├── utils.ts                  # General utilities
│   │   ├── format.ts                 # Formatting utilities (currency, date)
│   │   ├── validation.ts             # Zod schemas
│   │   └── constants.ts              # App constants
│   │
│   ├── 📁 hooks/                     # Global Custom Hooks
│   │   ├── use-toast.ts
│   │   ├── use-local-storage.ts
│   │   ├── use-debounce.ts
│   │   └── use-media-query.ts
│   │
│   ├── 📁 contexts/                  # React Contexts
│   │   ├── auth-context.tsx
│   │   ├── toast-context.tsx
│   │   └── theme-context.tsx
│   │
│   ├── 📁 types/                     # Global TypeScript Types
│   │   ├── global.d.ts
│   │   ├── api.types.ts
│   │   └── common.types.ts
│   │
│   └── 📁 styles/                    # Global Styles
│       └── globals.css               # Tailwind directives & custom CSS
│
├── 📁 tests/                         # Test Files
│   ├── 📁 unit/
│   │   └── *.test.ts
│   ├── 📁 integration/
│   │   └── *.test.ts
│   └── 📁 e2e/
│       └── *.spec.ts
│
├── .env                              # Environment variables (gitignored)
├── .env.example                      # Environment template
├── .eslintrc.json                    # ESLint configuration
├── .gitignore                        # Git ignore rules
├── .prettierrc                       # Prettier configuration
├── components.json                   # shadcn/ui configuration
├── next.config.js                    # Next.js configuration
├── package.json                      # Dependencies & scripts
├── postcss.config.js                 # PostCSS configuration
├── tailwind.config.ts                # Tailwind configuration
├── tsconfig.json                     # TypeScript configuration
└── README.md                         # Project README
```

---

## Key Directories Explained

### 1. `/src/app` - Next.js App Router

Folder ini berisi semua routing dan halaman aplikasi menggunakan Next.js App Router.

**Route Groups:**

- `(auth)` - Halaman authentication tanpa sidebar
- `(dashboard)` - Halaman dengan dashboard layout

**API Routes:**

- `/api/auth/*` - Endpoints autentikasi
- `/api/transactions/*` - CRUD transaksi
- `/api/budgets/*` - Manajemen budget
- `/api/analytics/*` - Data analytics
- `/api/savings-mode/*` - Status dan toggle Mode Hemat

### 2. `/src/components` - UI Components

Mengikuti prinsip **Atomic Design** yang dimodifikasi:

```
components/
├── ui/           # Atoms - Basic building blocks (Button, Input, etc.)
├── forms/        # Molecules - Form compositions
├── layout/       # Organism - Layout structures
├── dashboard/    # Feature - Dashboard-specific
├── transactions/ # Feature - Transaction-specific
├── budget/       # Feature - Budget-specific
├── analytics/    # Feature - Analytics-specific
└── savings-mode/ # Feature - Savings mode-specific
```

### 3. `/src/features` - Feature Modules

Setiap fitur memiliki struktur yang konsisten:

```
feature/
├── hooks/        # Feature-specific React hooks
├── services/     # API calls & business logic
├── types/        # TypeScript interfaces
└── index.ts      # Barrel exports
```

### 4. `/src/lib` - Utilities

```
lib/
├── prisma.ts     # Database client
├── auth.ts       # JWT handling
├── api.ts        # Fetch wrapper
├── utils.ts      # Helper functions
├── format.ts     # Formatting (currency, date)
├── validation.ts # Zod schemas
└── constants.ts  # App-wide constants
```

### 5. `/prisma` - Database

```
prisma/
├── schema.prisma  # Model definitions
├── seed.ts        # Initial data
└── migrations/    # Version-controlled changes
```

---

## File Naming Conventions

### Components

```
# PascalCase for component files
Button.tsx        ✓
button.tsx        ✓ (shadcn convention)
ButtonComponent.tsx  ✗

# Kebab-case for multi-word components
transaction-form.tsx  ✓
TransactionForm.tsx   ✓
transactionForm.tsx   ✗
```

### Hooks

```
# Prefix with "use"
use-auth.ts          ✓
useAuth.ts           ✓
auth-hook.ts         ✗
```

### Types

```
# Suffix with .types.ts
auth.types.ts        ✓
authTypes.ts         ✗
types/auth.ts        ✓
```

### Services

```
# Suffix with -service.ts
auth-service.ts      ✓
authService.ts       ✓
auth.service.ts      ✓
```

### API Routes

```
# Next.js convention
route.ts             ✓ (for API routes)
page.tsx             ✓ (for pages)
layout.tsx           ✓ (for layouts)
```

---

## Import Conventions

### Path Aliases (tsconfig.json)

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"],
      "@/components/*": ["./src/components/*"],
      "@/features/*": ["./src/features/*"],
      "@/lib/*": ["./src/lib/*"],
      "@/hooks/*": ["./src/hooks/*"],
      "@/contexts/*": ["./src/contexts/*"],
      "@/types/*": ["./src/types/*"]
    }
  }
}
```

### Import Order

```typescript
// 1. External libraries
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

// 2. Internal aliases (sorted alphabetically)
import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth";
import { cn } from "@/lib/utils";

// 3. Types
import type { Transaction } from "@/features/transactions/types";

// 4. Styles (if any)
import styles from "./Component.module.css";
```

---

## Key Files Explained

### 1. `src/lib/prisma.ts`

Singleton Prisma client untuk production-safe database connection.

```typescript
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
```

### 2. `src/lib/auth.ts`

JWT token management utilities.

```typescript
// Token creation, verification, and helper functions
export function createToken(payload: TokenPayload): string { ... }
export function verifyToken(token: string): TokenPayload | null { ... }
export function getTokenFromHeader(request: Request): string | null { ... }
```

### 3. `src/lib/utils.ts`

General utility functions.

```typescript
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

### 4. `src/lib/format.ts`

Formatting utilities untuk financial data.

```typescript
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}
```

### 5. `src/contexts/auth-context.tsx`

Global authentication state.

```typescript
interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
}
```

---

## Environment Variables

### `.env.example`

```env
# Database
DATABASE_URL="mysql://user:password@localhost:3306/qashfin"

# Authentication
JWT_SECRET="your-super-secret-jwt-key-min-32-chars"
JWT_EXPIRES_IN="7d"

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_API_URL="http://localhost:3000/api"

# Optional: Email (for password reset)
SMTP_HOST=""
SMTP_PORT=""
SMTP_USER=""
SMTP_PASS=""
```

---

## Scripts (package.json)

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "lint:fix": "next lint --fix",
    "format": "prettier --write .",
    "type-check": "tsc --noEmit",
    "db:generate": "prisma generate",
    "db:push": "prisma db push",
    "db:migrate": "prisma migrate dev",
    "db:seed": "tsx prisma/seed.ts",
    "db:studio": "prisma studio",
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage",
    "test:e2e": "playwright test"
  }
}
```

---

## Dependencies Overview

### Production Dependencies

```json
{
  "dependencies": {
    "next": "14.x",
    "react": "18.x",
    "react-dom": "18.x",
    "@prisma/client": "5.x",

    // UI Components
    "@radix-ui/react-*": "for shadcn/ui",
    "class-variance-authority": "for variants",
    "clsx": "for classnames",
    "tailwind-merge": "for merging tw classes",
    "lucide-react": "for icons",

    // Forms & Validation
    "react-hook-form": "7.x",
    "@hookform/resolvers": "3.x",
    "zod": "3.x",

    // Auth
    "jsonwebtoken": "9.x",
    "bcryptjs": "2.x",

    // Charts
    "recharts": "2.x",

    // Date handling
    "date-fns": "3.x"
  }
}
```

### Development Dependencies

```json
{
  "devDependencies": {
    "typescript": "5.x",
    "@types/node": "20.x",
    "@types/react": "18.x",
    "prisma": "5.x",

    // Styling
    "tailwindcss": "3.x",
    "postcss": "8.x",
    "autoprefixer": "10.x",

    // Code Quality
    "eslint": "8.x",
    "eslint-config-next": "14.x",
    "prettier": "3.x",
    "prettier-plugin-tailwindcss": "0.5.x",

    // Testing
    "jest": "29.x",
    "@testing-library/react": "14.x",
    "playwright": "1.x",

    // Types
    "@types/bcryptjs": "2.x",
    "@types/jsonwebtoken": "9.x"
  }
}
```

---

## Development Checklist

### Initial Setup

- [ ] Clone repository
- [ ] Run `npm install`
- [ ] Copy `.env.example` to `.env`
- [ ] Configure database connection
- [ ] Run `npm run db:generate`
- [ ] Run `npm run db:push`
- [ ] Run `npm run db:seed`
- [ ] Run `npm run dev`

### Adding New Feature

- [ ] Create feature folder in `/src/features`
- [ ] Define types in `types/`
- [ ] Create service in `services/`
- [ ] Create hooks in `hooks/`
- [ ] Create components in `/src/components/[feature]`
- [ ] Add API routes if needed
- [ ] Add page routes if needed
- [ ] Write tests
- [ ] Update documentation

---

_Dokumen ini adalah bagian dari dokumentasi QashFin Project._
