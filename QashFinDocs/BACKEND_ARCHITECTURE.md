# ⚙️ Backend Architecture - QashFin

**Version**: 1.0  
**Date**: 10 Maret 2026  
**Status**: Planning

---

## 1. Architecture Overview

### High-Level Backend Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    Client (Browser)                             │
└────────────────────────────┬────────────────────────────────────┘
                             │ HTTPS
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│              Next.js Application Server                         │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                API Routes Layer                          │  │
│  │  /api/auth/*  /api/transactions/*  /api/budgets/*       │  │
│  │  /api/categories/*  /api/analytics/*  /api/savings/*     │  │
│  └─────────────────────────────┬────────────────────────────┘  │
│                                │                                │
│  ┌─────────────────────────────▼────────────────────────────┐  │
│  │                  Middleware Layer                        │  │
│  │  Auth Middleware  │  Validation  │  Error Handler        │  │
│  └─────────────────────────────┬────────────────────────────┘  │
│                                │                                │
│  ┌─────────────────────────────▼────────────────────────────┐  │
│  │               Business Logic Layer                       │  │
│  │  Auth Service  │  Transaction Service  │  Budget Service │  │
│  └─────────────────────────────┬────────────────────────────┘  │
│                                │                                │
│  ┌─────────────────────────────▼────────────────────────────┐  │
│  │                Data Access Layer (Prisma)                │  │
│  └─────────────────────────────┬────────────────────────────┘  │
└────────────────────────────────┼────────────────────────────────┘
                                 │
                                 ▼
┌─────────────────────────────────────────────────────────────────┐
│                     MySQL Database                              │
└─────────────────────────────────────────────────────────────────┘
```

### Architecture Layers

| Layer           | Responsibility            | Location                    |
| --------------- | ------------------------- | --------------------------- |
| **API Routes**  | HTTP handling, routing    | `/src/app/api/`             |
| **Middleware**  | Auth, validation, logging | `/src/lib/middleware/`      |
| **Services**    | Business logic            | `/src/features/*/services/` |
| **Data Access** | Database queries          | Prisma Client               |

---

## 2. Technology Stack

### Core Technologies

```
Runtime:         Node.js v18+ (via Next.js)
Framework:       Next.js 14 (App Router API Routes)
Language:        TypeScript 5.x
ORM:             Prisma 5.x
Database:        MySQL 8.x
Authentication:  JWT (jsonwebtoken)
Validation:      Zod
Password Hash:   bcryptjs
Date Handling:   date-fns
```

### Package Dependencies

```json
{
  "dependencies": {
    "@prisma/client": "^5.x",
    "jsonwebtoken": "^9.x",
    "bcryptjs": "^2.x",
    "zod": "^3.x",
    "date-fns": "^3.x"
  },
  "devDependencies": {
    "prisma": "^5.x",
    "@types/jsonwebtoken": "^9.x",
    "@types/bcryptjs": "^2.x"
  }
}
```

---

## 3. Database Design

### 3.1 Database Configuration

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "mysql"
  url      = env("DATABASE_URL")
}
```

### 3.2 Schema Models

```prisma
// User Model
model User {
  id            String    @id @default(cuid())
  email         String    @unique
  name          String
  password      String
  monthlyIncome Int       @default(0)
  savingsTarget Int       @default(10) // Percentage
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
  deletedAt     DateTime?

  // Relations
  transactions Transaction[]
  budgets      Budget[]
  savingsMode  SavingsMode?

  @@index([email])
  @@map("users")
}

// Category Model
model Category {
  id          String    @id @default(cuid())
  name        String
  type        TransactionType
  icon        String
  color       String
  isEssential Boolean   @default(false) // For savings mode
  isDefault   Boolean   @default(false)
  createdAt   DateTime  @default(now())

  // Relations
  transactions Transaction[]
  budgets      Budget[]

  @@unique([name, type])
  @@map("categories")
}

// Transaction Model
model Transaction {
  id          String          @id @default(cuid())
  amount      Int             // Stored in smallest unit (rupiah)
  type        TransactionType
  description String?
  date        DateTime
  isNonEssential Boolean      @default(false)
  createdAt   DateTime        @default(now())
  updatedAt   DateTime        @updatedAt

  // Relations
  userId      String
  user        User            @relation(fields: [userId], references: [id])
  categoryId  String
  category    Category        @relation(fields: [categoryId], references: [id])

  @@index([userId])
  @@index([date])
  @@index([categoryId])
  @@map("transactions")
}

// Budget Model
model Budget {
  id          String    @id @default(cuid())
  amount      Int       // Budget limit
  spent       Int       @default(0) // Current spent
  period      DateTime  // Month/Year
  warningAt   Int       @default(80) // Percentage
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  // Relations
  userId      String
  user        User      @relation(fields: [userId], references: [id])
  categoryId  String
  category    Category  @relation(fields: [categoryId], references: [id])

  @@unique([userId, categoryId, period])
  @@index([userId])
  @@map("budgets")
}

// Savings Mode Model
model SavingsMode {
  id              String    @id @default(cuid())
  isActive        Boolean   @default(false)
  activatedAt     DateTime?
  threshold       Int       @default(500000) // Min balance
  dailyAllowance  Int       @default(0)
  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt

  // Relations
  userId          String    @unique
  user            User      @relation(fields: [userId], references: [id])

  @@map("savings_modes")
}

// Enums
enum TransactionType {
  INCOME
  EXPENSE
}
```

### 3.3 Database Indexes Strategy

| Table        | Index          | Purpose               |
| ------------ | -------------- | --------------------- |
| users        | email          | Login lookup          |
| transactions | userId         | User's transactions   |
| transactions | date           | Date filtering        |
| transactions | categoryId     | Category filtering    |
| budgets      | userId, period | Monthly budget lookup |

---

## 4. API Design

### 4.1 RESTful Conventions

```
HTTP Methods:
GET     - Retrieve resource(s)
POST    - Create new resource
PUT     - Update entire resource
PATCH   - Partial update
DELETE  - Remove resource

URL Structure:
/api/[resource]           - Collection
/api/[resource]/[id]      - Single item
/api/[resource]/[id]/[sub] - Nested resource
```

### 4.2 Response Format

#### Success Response

```typescript
// Single resource
{
  "success": true,
  "message": "Transaction created successfully",
  "data": {
    "id": "clx123abc",
    "amount": 50000,
    "type": "EXPENSE",
    "category": "Food",
    "date": "2026-03-10T12:00:00Z"
  }
}

// Collection with pagination
{
  "success": true,
  "message": "Transactions retrieved",
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "totalPages": 8,
    "hasNext": true,
    "hasPrev": false
  }
}
```

#### Error Response

```typescript
{
  "success": false,
  "message": "Validation failed",
  "error": "VALIDATION_ERROR",
  "details": [
    {
      "field": "amount",
      "message": "Amount must be greater than 0"
    },
    {
      "field": "categoryId",
      "message": "Category is required"
    }
  ]
}
```

### 4.3 HTTP Status Codes

| Code | Meaning      | Usage                      |
| ---- | ------------ | -------------------------- |
| 200  | OK           | Successful GET, PUT, PATCH |
| 201  | Created      | Successful POST            |
| 204  | No Content   | Successful DELETE          |
| 400  | Bad Request  | Validation error           |
| 401  | Unauthorized | Invalid/missing token      |
| 403  | Forbidden    | Insufficient permissions   |
| 404  | Not Found    | Resource doesn't exist     |
| 409  | Conflict     | Duplicate resource         |
| 500  | Server Error | Unexpected error           |

---

## 5. Authentication & Authorization

### 5.1 JWT Implementation

```typescript
// src/lib/auth.ts

import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const JWT_SECRET = process.env.JWT_SECRET!;
const JWT_EXPIRES_IN = "7d";

export interface TokenPayload {
  userId: string;
  email: string;
  name: string;
}

// Generate token
export function createToken(payload: TokenPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

// Verify token
export function verifyToken(token: string): TokenPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as TokenPayload;
  } catch {
    return null;
  }
}

// Password hashing
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

// Password verification
export async function verifyPassword(
  password: string,
  hashedPassword: string,
): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}

// Extract token from request
export function getTokenFromHeader(request: Request): string | null {
  const authHeader = request.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    return null;
  }
  return authHeader.substring(7);
}
```

### 5.2 Auth Middleware

```typescript
// src/lib/middleware/auth.ts

import { NextRequest, NextResponse } from "next/server";
import { verifyToken, getTokenFromHeader } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function withAuth(
  request: NextRequest,
  handler: (req: NextRequest, user: User) => Promise<NextResponse>,
) {
  // Get token
  const token = getTokenFromHeader(request);
  if (!token) {
    return NextResponse.json(
      {
        success: false,
        message: "Authentication required",
        error: "UNAUTHORIZED",
      },
      { status: 401 },
    );
  }

  // Verify token
  const payload = verifyToken(token);
  if (!payload) {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid or expired token",
        error: "INVALID_TOKEN",
      },
      { status: 401 },
    );
  }

  // Get user
  const user = await prisma.user.findUnique({
    where: { id: payload.userId, deletedAt: null },
  });

  if (!user) {
    return NextResponse.json(
      { success: false, message: "User not found", error: "USER_NOT_FOUND" },
      { status: 404 },
    );
  }

  // Call handler with authenticated user
  return handler(request, user);
}
```

---

## 6. Validation

### 6.1 Zod Schemas

```typescript
// src/lib/validation.ts

import { z } from "zod";

// Auth schemas
export const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Invalid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(100),
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

// Transaction schemas
export const createTransactionSchema = z.object({
  amount: z.number().positive("Amount must be greater than 0"),
  type: z.enum(["INCOME", "EXPENSE"]),
  categoryId: z.string().cuid("Invalid category"),
  date: z.string().datetime().or(z.date()),
  description: z.string().max(255).optional(),
  isNonEssential: z.boolean().optional(),
});

export const updateTransactionSchema = createTransactionSchema.partial();

// Budget schemas
export const createBudgetSchema = z.object({
  categoryId: z.string().cuid("Invalid category"),
  amount: z.number().positive("Budget must be greater than 0"),
  period: z.string().datetime().or(z.date()),
  warningAt: z.number().min(1).max(100).optional(),
});

// Query schemas
export const paginationSchema = z.object({
  page: z.coerce.number().int().positive().optional().default(1),
  limit: z.coerce.number().int().min(1).max(100).optional().default(20),
});

export const transactionFilterSchema = paginationSchema.extend({
  type: z.enum(["INCOME", "EXPENSE"]).optional(),
  categoryId: z.string().cuid().optional(),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
  sortBy: z.enum(["date", "amount", "createdAt"]).optional().default("date"),
  order: z.enum(["asc", "desc"]).optional().default("desc"),
});
```

### 6.2 Validation Helper

```typescript
// src/lib/validation.ts (continued)

import { ZodSchema, ZodError } from "zod";

export function validateBody<T>(
  schema: ZodSchema<T>,
  data: unknown,
): { success: true; data: T } | { success: false; errors: ValidationError[] } {
  try {
    const validated = schema.parse(data);
    return { success: true, data: validated };
  } catch (error) {
    if (error instanceof ZodError) {
      const errors = error.errors.map((e) => ({
        field: e.path.join("."),
        message: e.message,
      }));
      return { success: false, errors };
    }
    throw error;
  }
}

interface ValidationError {
  field: string;
  message: string;
}
```

---

## 7. API Route Examples

### 7.1 Register Endpoint

```typescript
// src/app/api/auth/register/route.ts

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createToken, hashPassword } from "@/lib/auth";
import { validateBody, registerSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    // Parse body
    const body = await request.json();

    // Validate
    const validation = validateBody(registerSchema, body);
    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation failed",
          error: "VALIDATION_ERROR",
          details: validation.errors,
        },
        { status: 400 },
      );
    }

    const { name, email, password } = validation.data;

    // Check existing user
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        {
          success: false,
          message: "Email already registered",
          error: "EMAIL_EXISTS",
        },
        { status: 409 },
      );
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create user
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
      },
    });

    // Generate token
    const token = createToken({
      userId: user.id,
      email: user.email,
      name: user.name,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Registration successful",
        token,
        user,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Internal server error",
        error: "SERVER_ERROR",
      },
      { status: 500 },
    );
  }
}
```

### 7.2 Transactions Endpoint

```typescript
// src/app/api/transactions/route.ts

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { withAuth } from "@/lib/middleware/auth";
import {
  validateBody,
  createTransactionSchema,
  transactionFilterSchema,
} from "@/lib/validation";

// GET /api/transactions
export async function GET(request: NextRequest) {
  return withAuth(request, async (req, user) => {
    // Parse query parameters
    const searchParams = req.nextUrl.searchParams;
    const params = Object.fromEntries(searchParams.entries());

    const validation = validateBody(transactionFilterSchema, params);
    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid parameters",
          details: validation.errors,
        },
        { status: 400 },
      );
    }

    const { page, limit, type, categoryId, startDate, endDate, sortBy, order } =
      validation.data;

    // Build where clause
    const where: any = { userId: user.id };
    if (type) where.type = type;
    if (categoryId) where.categoryId = categoryId;
    if (startDate || endDate) {
      where.date = {};
      if (startDate) where.date.gte = new Date(startDate);
      if (endDate) where.date.lte = new Date(endDate);
    }

    // Get total count
    const total = await prisma.transaction.count({ where });

    // Get transactions
    const transactions = await prisma.transaction.findMany({
      where,
      include: {
        category: {
          select: { id: true, name: true, icon: true, color: true },
        },
      },
      orderBy: { [sortBy]: order },
      skip: (page - 1) * limit,
      take: limit,
    });

    return NextResponse.json({
      success: true,
      data: transactions,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1,
      },
    });
  });
}

// POST /api/transactions
export async function POST(request: NextRequest) {
  return withAuth(request, async (req, user) => {
    const body = await req.json();

    const validation = validateBody(createTransactionSchema, body);
    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation failed",
          details: validation.errors,
        },
        { status: 400 },
      );
    }

    const { amount, type, categoryId, date, description, isNonEssential } =
      validation.data;

    // Create transaction with budget update
    const transaction = await prisma.$transaction(async (tx) => {
      // Create transaction
      const created = await tx.transaction.create({
        data: {
          userId: user.id,
          amount,
          type,
          categoryId,
          date: new Date(date),
          description,
          isNonEssential: isNonEssential ?? false,
        },
        include: {
          category: true,
        },
      });

      // Update budget if expense
      if (type === "EXPENSE") {
        const budgetPeriod = new Date(date);
        budgetPeriod.setDate(1); // First day of month

        await tx.budget.updateMany({
          where: {
            userId: user.id,
            categoryId,
            period: budgetPeriod,
          },
          data: {
            spent: { increment: amount },
          },
        });
      }

      return created;
    });

    return NextResponse.json(
      {
        success: true,
        message: "Transaction created successfully",
        data: transaction,
      },
      { status: 201 },
    );
  });
}
```

---

## 8. Error Handling

### 8.1 Error Types

```typescript
// src/lib/errors.ts

export class AppError extends Error {
  constructor(
    public message: string,
    public statusCode: number,
    public errorCode: string,
    public details?: any,
  ) {
    super(message);
    this.name = "AppError";
  }
}

export class ValidationError extends AppError {
  constructor(details: { field: string; message: string }[]) {
    super("Validation failed", 400, "VALIDATION_ERROR", details);
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = "Authentication required") {
    super(message, 401, "UNAUTHORIZED");
  }
}

export class ForbiddenError extends AppError {
  constructor(message = "Access denied") {
    super(message, 403, "FORBIDDEN");
  }
}

export class NotFoundError extends AppError {
  constructor(resource = "Resource") {
    super(`${resource} not found`, 404, "NOT_FOUND");
  }
}

export class ConflictError extends AppError {
  constructor(message: string) {
    super(message, 409, "CONFLICT");
  }
}
```

### 8.2 Error Handler

```typescript
// src/lib/error-handler.ts

import { NextResponse } from "next/server";
import { AppError } from "./errors";

export function handleError(error: unknown): NextResponse {
  console.error("Error:", error);

  if (error instanceof AppError) {
    return NextResponse.json(
      {
        success: false,
        message: error.message,
        error: error.errorCode,
        details: error.details,
      },
      { status: error.statusCode },
    );
  }

  // Prisma errors
  if (
    error instanceof Error &&
    error.name === "PrismaClientKnownRequestError"
  ) {
    return NextResponse.json(
      {
        success: false,
        message: "Database error",
        error: "DATABASE_ERROR",
      },
      { status: 500 },
    );
  }

  // Generic error
  return NextResponse.json(
    {
      success: false,
      message: "Internal server error",
      error: "SERVER_ERROR",
    },
    { status: 500 },
  );
}
```

---

## 9. Business Logic

### 9.1 Budget Service

```typescript
// src/features/budget/services/budget-service.ts

import { prisma } from "@/lib/prisma";

export class BudgetService {
  // Check budget status
  async checkBudgetStatus(userId: string, categoryId: string, amount: number) {
    const currentMonth = new Date();
    currentMonth.setDate(1);

    const budget = await prisma.budget.findUnique({
      where: {
        userId_categoryId_period: {
          userId,
          categoryId,
          period: currentMonth,
        },
      },
    });

    if (!budget) {
      return { status: "NO_BUDGET", remaining: null };
    }

    const remaining = budget.amount - budget.spent;
    const afterTransaction = remaining - amount;
    const usagePercentage = ((budget.spent + amount) / budget.amount) * 100;

    if (afterTransaction < 0) {
      return {
        status: "OVER_BUDGET",
        remaining,
        usagePercentage,
        message: `This transaction will exceed your budget by ${Math.abs(afterTransaction)}`,
      };
    }

    if (usagePercentage >= budget.warningAt) {
      return {
        status: "WARNING",
        remaining: afterTransaction,
        usagePercentage,
        message: `Budget usage will reach ${usagePercentage.toFixed(0)}%`,
      };
    }

    return { status: "OK", remaining: afterTransaction, usagePercentage };
  }

  // Get monthly budget summary
  async getMonthlyBudgetSummary(userId: string, month: Date) {
    const startOfMonth = new Date(month);
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    const budgets = await prisma.budget.findMany({
      where: {
        userId,
        period: startOfMonth,
      },
      include: {
        category: true,
      },
    });

    const totalBudget = budgets.reduce((sum, b) => sum + b.amount, 0);
    const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0);

    return {
      budgets,
      summary: {
        totalBudget,
        totalSpent,
        remaining: totalBudget - totalSpent,
        usagePercentage: totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0,
      },
    };
  }
}
```

### 9.2 Savings Mode Service

```typescript
// src/features/savings-mode/services/savings-mode-service.ts

import { prisma } from "@/lib/prisma";
import { startOfMonth, endOfMonth, differenceInDays } from "date-fns";

export class SavingsModeService {
  // Check if should auto-activate
  async checkAutoActivation(userId: string): Promise<boolean> {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { savingsMode: true },
    });

    if (!user || user.savingsMode?.isActive) {
      return false;
    }

    // Calculate current balance
    const balance = await this.calculateBalance(userId);
    const threshold = user.savingsMode?.threshold ?? 500000;

    // Check conditions
    if (balance < threshold) {
      await this.activateSavingsMode(userId, balance);
      return true;
    }

    // Check budget usage
    const budgetSummary = await this.getBudgetUsage(userId);
    if (budgetSummary.usagePercentage > 90) {
      await this.activateSavingsMode(userId, balance);
      return true;
    }

    return false;
  }

  // Calculate current balance
  async calculateBalance(userId: string): Promise<number> {
    const result = await prisma.transaction.groupBy({
      by: ["type"],
      where: { userId },
      _sum: { amount: true },
    });

    const income = result.find((r) => r.type === "INCOME")?._sum.amount ?? 0;
    const expense = result.find((r) => r.type === "EXPENSE")?._sum.amount ?? 0;

    return income - expense;
  }

  // Activate savings mode
  async activateSavingsMode(userId: string, currentBalance: number) {
    const today = new Date();
    const monthEnd = endOfMonth(today);
    const daysRemaining = differenceInDays(monthEnd, today);
    const dailyAllowance = Math.floor(
      currentBalance / Math.max(daysRemaining, 1),
    );

    await prisma.savingsMode.upsert({
      where: { userId },
      create: {
        userId,
        isActive: true,
        activatedAt: new Date(),
        dailyAllowance,
      },
      update: {
        isActive: true,
        activatedAt: new Date(),
        dailyAllowance,
      },
    });
  }

  // Deactivate savings mode
  async deactivateSavingsMode(userId: string) {
    await prisma.savingsMode.update({
      where: { userId },
      data: {
        isActive: false,
        activatedAt: null,
        dailyAllowance: 0,
      },
    });
  }

  // Get budget usage percentage
  private async getBudgetUsage(userId: string) {
    const currentMonth = new Date();
    currentMonth.setDate(1);

    const budgets = await prisma.budget.findMany({
      where: { userId, period: currentMonth },
    });

    const totalBudget = budgets.reduce((sum, b) => sum + b.amount, 0);
    const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0);

    return {
      totalBudget,
      totalSpent,
      usagePercentage: totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0,
    };
  }
}
```

---

## 10. Testing

### 10.1 Unit Test Example

```typescript
// tests/unit/services/budget-service.test.ts

import { BudgetService } from "@/features/budget/services/budget-service";
import { prisma } from "@/lib/prisma";

jest.mock("@/lib/prisma");

describe("BudgetService", () => {
  const budgetService = new BudgetService();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("checkBudgetStatus", () => {
    it("should return OK when under budget", async () => {
      (prisma.budget.findUnique as jest.Mock).mockResolvedValue({
        amount: 1000000,
        spent: 500000,
        warningAt: 80,
      });

      const result = await budgetService.checkBudgetStatus(
        "user1",
        "category1",
        100000,
      );

      expect(result.status).toBe("OK");
      expect(result.remaining).toBe(400000);
    });

    it("should return WARNING when approaching limit", async () => {
      (prisma.budget.findUnique as jest.Mock).mockResolvedValue({
        amount: 1000000,
        spent: 750000,
        warningAt: 80,
      });

      const result = await budgetService.checkBudgetStatus(
        "user1",
        "category1",
        100000,
      );

      expect(result.status).toBe("WARNING");
      expect(result.usagePercentage).toBe(85);
    });

    it("should return OVER_BUDGET when exceeding limit", async () => {
      (prisma.budget.findUnique as jest.Mock).mockResolvedValue({
        amount: 1000000,
        spent: 900000,
        warningAt: 80,
      });

      const result = await budgetService.checkBudgetStatus(
        "user1",
        "category1",
        200000,
      );

      expect(result.status).toBe("OVER_BUDGET");
    });
  });
});
```

### 10.2 Integration Test Example

```typescript
// tests/integration/api/transactions.test.ts

import { createMocks } from "node-mocks-http";
import { POST, GET } from "@/app/api/transactions/route";

describe("/api/transactions", () => {
  describe("POST", () => {
    it("should create transaction with valid data", async () => {
      const { req, res } = createMocks({
        method: "POST",
        headers: {
          Authorization: "Bearer valid-token",
          "Content-Type": "application/json",
        },
        body: {
          amount: 50000,
          type: "EXPENSE",
          categoryId: "category123",
          date: "2026-03-10T00:00:00Z",
        },
      });

      await POST(req);

      expect(res._getStatusCode()).toBe(201);
      expect(JSON.parse(res._getData()).success).toBe(true);
    });
  });
});
```

---

## 11. Performance Optimization

### 11.1 Database Optimization

- Use indexes on frequently queried fields
- Use `select` to limit returned fields
- Use pagination for large datasets
- Use database transactions for consistency

### 11.2 Query Optimization

```typescript
// Good: Select only needed fields
const user = await prisma.user.findUnique({
  where: { id: userId },
  select: {
    id: true,
    name: true,
    email: true,
    // Don't select password, etc.
  },
});

// Good: Use transactions for multiple operations
await prisma.$transaction([
  prisma.transaction.create({ ... }),
  prisma.budget.update({ ... }),
]);
```

---

## 12. Security Best Practices

1. **Input Validation**: Always validate with Zod
2. **SQL Injection**: Use Prisma (parameterized)
3. **Password**: bcrypt with cost 12
4. **JWT**: Short expiration, secure secret
5. **HTTPS**: Enforce in production
6. **Rate Limiting**: Implement (future)
7. **Logging**: Log security events

---

_Dokumen ini adalah bagian dari dokumentasi QashFin Project._
