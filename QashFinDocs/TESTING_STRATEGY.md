# 🧪 Testing Strategy - QashFin

**Version**: 1.0  
**Date**: 10 Maret 2026  
**Status**: Planning

---

## 1. Testing Overview

### Testing Pyramid

```
                    ┌───────────┐
                   /   E2E      \      10% - User journeys
                  /    Tests     \
                 /───────────────\
                /  Integration    \    20% - Feature tests
               /     Tests         \
              /─────────────────────\
             /       Unit Tests      \  70% - Component tests
            /─────────────────────────\
           ─────────────────────────────
```

### Testing Stack

```
Framework:        Jest + React Testing Library
E2E:              Playwright
API Testing:      Supertest
Mocking:          MSW (Mock Service Worker)
Coverage:         Istanbul (Jest built-in)
CI:               GitHub Actions
```

---

## 2. Testing Scope

### 2.1 Unit Testing

| Target             | Coverage Goal | Priority |
| ------------------ | ------------- | -------- |
| Utility functions  | 100%          | High     |
| Validation schemas | 100%          | High     |
| Custom hooks       | 90%           | High     |
| Components         | 80%           | Medium   |
| Services           | 90%           | High     |

### 2.2 Integration Testing

| Target              | Coverage Goal | Priority |
| ------------------- | ------------- | -------- |
| API endpoints       | 100%          | Critical |
| Database operations | 90%           | High     |
| Auth flow           | 100%          | Critical |
| Form submissions    | 80%           | High     |

### 2.3 E2E Testing

| Flow                    | Priority |
| ----------------------- | -------- |
| User registration       | Critical |
| User login/logout       | Critical |
| Add transaction         | Critical |
| View transactions       | High     |
| Set budget              | High     |
| Budget warning          | High     |
| Savings mode activation | Medium   |

---

## 3. Unit Tests

### 3.1 Utility Functions

```typescript
// tests/unit/lib/format.test.ts

import { formatCurrency, formatDate, formatNumber } from "@/lib/format";

describe("formatCurrency", () => {
  it("should format number to IDR currency", () => {
    expect(formatCurrency(1250000)).toBe("Rp 1.250.000");
  });

  it("should handle zero", () => {
    expect(formatCurrency(0)).toBe("Rp 0");
  });

  it("should handle negative numbers", () => {
    expect(formatCurrency(-50000)).toBe("-Rp 50.000");
  });
});

describe("formatDate", () => {
  it("should format date to Indonesian format", () => {
    const date = new Date("2026-03-10");
    expect(formatDate(date)).toBe("10 Mar 2026");
  });

  it("should handle string date", () => {
    expect(formatDate("2026-03-10")).toBe("10 Mar 2026");
  });
});

describe("formatNumber", () => {
  it("should format number with thousand separator", () => {
    expect(formatNumber(1500000)).toBe("1.500.000");
  });
});
```

### 3.2 Validation Schemas

```typescript
// tests/unit/lib/validation.test.ts

import {
  registerSchema,
  createTransactionSchema,
  createBudgetSchema,
} from "@/lib/validation";

describe("registerSchema", () => {
  it("should validate correct data", () => {
    const data = {
      name: "Rina Pratiwi",
      email: "rina@example.com",
      password: "SecurePass123",
    };

    const result = registerSchema.safeParse(data);
    expect(result.success).toBe(true);
  });

  it("should reject short name", () => {
    const data = {
      name: "R",
      email: "rina@example.com",
      password: "SecurePass123",
    };

    const result = registerSchema.safeParse(data);
    expect(result.success).toBe(false);
  });

  it("should reject invalid email", () => {
    const data = {
      name: "Rina",
      email: "invalid-email",
      password: "SecurePass123",
    };

    const result = registerSchema.safeParse(data);
    expect(result.success).toBe(false);
  });

  it("should reject short password", () => {
    const data = {
      name: "Rina",
      email: "rina@example.com",
      password: "1234567",
    };

    const result = registerSchema.safeParse(data);
    expect(result.success).toBe(false);
  });
});

describe("createTransactionSchema", () => {
  it("should validate correct expense", () => {
    const data = {
      amount: 50000,
      type: "EXPENSE",
      categoryId: "cat_001",
      date: "2026-03-10",
    };

    const result = createTransactionSchema.safeParse(data);
    expect(result.success).toBe(true);
  });

  it("should reject zero amount", () => {
    const data = {
      amount: 0,
      type: "EXPENSE",
      categoryId: "cat_001",
      date: "2026-03-10",
    };

    const result = createTransactionSchema.safeParse(data);
    expect(result.success).toBe(false);
  });

  it("should reject negative amount", () => {
    const data = {
      amount: -100,
      type: "EXPENSE",
      categoryId: "cat_001",
      date: "2026-03-10",
    };

    const result = createTransactionSchema.safeParse(data);
    expect(result.success).toBe(false);
  });
});
```

### 3.3 Custom Hooks

```typescript
// tests/unit/hooks/useTransactions.test.ts

import { renderHook, waitFor } from "@testing-library/react";
import { useTransactions } from "@/features/transaction/hooks/useTransactions";
import { transactionService } from "@/features/transaction/services/transaction.service";

jest.mock("@/features/transaction/services/transaction.service");

describe("useTransactions", () => {
  const mockTransactions = [
    {
      id: "txn_001",
      amount: 50000,
      type: "EXPENSE",
      category: { name: "Food" },
    },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should fetch transactions on mount", async () => {
    (transactionService.getAll as jest.Mock).mockResolvedValue({
      data: mockTransactions,
      pagination: { page: 1, totalPages: 1 },
    });

    const { result } = renderHook(() => useTransactions());

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.data).toEqual(mockTransactions);
  });

  it("should handle error", async () => {
    const error = new Error("Network error");
    (transactionService.getAll as jest.Mock).mockRejectedValue(error);

    const { result } = renderHook(() => useTransactions());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.error).toEqual(error);
  });

  it("should refetch when filters change", async () => {
    (transactionService.getAll as jest.Mock).mockResolvedValue({
      data: mockTransactions,
      pagination: { page: 1, totalPages: 1 },
    });

    const { result, rerender } = renderHook(
      ({ filters }) => useTransactions(filters),
      { initialProps: { filters: { type: undefined } } },
    );

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    rerender({ filters: { type: "EXPENSE" } });

    await waitFor(() => {
      expect(transactionService.getAll).toHaveBeenCalledWith(
        expect.objectContaining({ type: "EXPENSE" }),
      );
    });
  });
});
```

### 3.4 Component Tests

```typescript
// tests/unit/components/TransactionCard.test.tsx

import { render, screen, fireEvent } from '@testing-library/react';
import { TransactionCard } from '@/features/transaction/components/TransactionCard';

const mockTransaction = {
  id: 'txn_001',
  amount: 50000,
  type: 'EXPENSE' as const,
  date: '2026-03-10',
  description: 'Lunch',
  category: {
    id: 'cat_001',
    name: 'Food',
    icon: '🍔',
    color: '#f97316',
  },
};

describe('TransactionCard', () => {
  it('renders transaction details', () => {
    render(<TransactionCard transaction={mockTransaction} />);

    expect(screen.getByText('Food')).toBeInTheDocument();
    expect(screen.getByText('🍔')).toBeInTheDocument();
    expect(screen.getByText('-Rp 50.000')).toBeInTheDocument();
  });

  it('shows positive amount for income', () => {
    const income = { ...mockTransaction, type: 'INCOME' as const };
    render(<TransactionCard transaction={income} />);

    expect(screen.getByText('+Rp 50.000')).toBeInTheDocument();
  });

  it('calls onClick when clicked', () => {
    const handleClick = jest.fn();
    render(<TransactionCard transaction={mockTransaction} onClick={handleClick} />);

    fireEvent.click(screen.getByRole('article'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('displays expense in red color', () => {
    render(<TransactionCard transaction={mockTransaction} />);

    const amount = screen.getByText('-Rp 50.000');
    expect(amount).toHaveClass('text-red-500');
  });

  it('displays income in green color', () => {
    const income = { ...mockTransaction, type: 'INCOME' as const };
    render(<TransactionCard transaction={income} />);

    const amount = screen.getByText('+Rp 50.000');
    expect(amount).toHaveClass('text-green-500');
  });
});
```

---

## 4. Integration Tests

### 4.1 API Endpoint Tests

```typescript
// tests/integration/api/auth.test.ts

import { createMocks } from "node-mocks-http";
import { POST as registerHandler } from "@/app/api/auth/register/route";
import { POST as loginHandler } from "@/app/api/auth/login/route";
import { prisma } from "@/lib/prisma";

describe("/api/auth", () => {
  beforeEach(async () => {
    await prisma.user.deleteMany();
  });

  describe("POST /api/auth/register", () => {
    it("should register new user", async () => {
      const { req } = createMocks({
        method: "POST",
        body: {
          name: "Test User",
          email: "test@example.com",
          password: "password123",
        },
      });

      const response = await registerHandler(req);
      const data = await response.json();

      expect(response.status).toBe(201);
      expect(data.success).toBe(true);
      expect(data.data.user.email).toBe("test@example.com");
      expect(data.data.token).toBeDefined();
    });

    it("should reject duplicate email", async () => {
      // Create existing user
      await prisma.user.create({
        data: {
          id: "existing_user",
          name: "Existing",
          email: "test@example.com",
          password: "hashedpassword",
        },
      });

      const { req } = createMocks({
        method: "POST",
        body: {
          name: "Test User",
          email: "test@example.com",
          password: "password123",
        },
      });

      const response = await registerHandler(req);
      const data = await response.json();

      expect(response.status).toBe(409);
      expect(data.error).toBe("EMAIL_EXISTS");
    });

    it("should validate required fields", async () => {
      const { req } = createMocks({
        method: "POST",
        body: {
          name: "",
          email: "invalid",
          password: "123",
        },
      });

      const response = await registerHandler(req);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data.error).toBe("VALIDATION_ERROR");
      expect(data.details).toHaveLength(3);
    });
  });

  describe("POST /api/auth/login", () => {
    beforeEach(async () => {
      // Create test user
      const bcrypt = require("bcryptjs");
      const hashedPassword = await bcrypt.hash("password123", 12);

      await prisma.user.create({
        data: {
          id: "test_user",
          name: "Test User",
          email: "test@example.com",
          password: hashedPassword,
        },
      });
    });

    it("should login with correct credentials", async () => {
      const { req } = createMocks({
        method: "POST",
        body: {
          email: "test@example.com",
          password: "password123",
        },
      });

      const response = await loginHandler(req);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.success).toBe(true);
      expect(data.data.token).toBeDefined();
    });

    it("should reject wrong password", async () => {
      const { req } = createMocks({
        method: "POST",
        body: {
          email: "test@example.com",
          password: "wrongpassword",
        },
      });

      const response = await loginHandler(req);
      const data = await response.json();

      expect(response.status).toBe(401);
      expect(data.error).toBe("INVALID_CREDENTIALS");
    });
  });
});
```

### 4.2 Transaction API Tests

```typescript
// tests/integration/api/transactions.test.ts

import { createMocks } from "node-mocks-http";
import { GET, POST } from "@/app/api/transactions/route";
import { prisma } from "@/lib/prisma";
import { createToken } from "@/lib/auth";

describe("/api/transactions", () => {
  let authToken: string;
  const userId = "test_user_123";

  beforeAll(async () => {
    // Create test user
    await prisma.user.create({
      data: {
        id: userId,
        name: "Test User",
        email: "test@example.com",
        password: "hashed",
      },
    });

    authToken = createToken({
      userId,
      email: "test@example.com",
      name: "Test",
    });
  });

  afterAll(async () => {
    await prisma.transaction.deleteMany();
    await prisma.user.deleteMany();
  });

  describe("POST /api/transactions", () => {
    it("should create transaction", async () => {
      const { req } = createMocks({
        method: "POST",
        headers: { Authorization: `Bearer ${authToken}` },
        body: {
          amount: 50000,
          type: "EXPENSE",
          categoryId: "cat_expense_001",
          date: "2026-03-10",
        },
      });

      const response = await POST(req);
      const data = await response.json();

      expect(response.status).toBe(201);
      expect(data.data.amount).toBe(50000);
    });

    it("should require authentication", async () => {
      const { req } = createMocks({
        method: "POST",
        body: {
          amount: 50000,
          type: "EXPENSE",
          categoryId: "cat_001",
          date: "2026-03-10",
        },
      });

      const response = await POST(req);
      expect(response.status).toBe(401);
    });
  });

  describe("GET /api/transactions", () => {
    beforeEach(async () => {
      await prisma.transaction.createMany({
        data: [
          {
            id: "txn_1",
            userId,
            amount: 50000,
            type: "EXPENSE",
            categoryId: "cat_expense_001",
            date: new Date("2026-03-10"),
          },
          {
            id: "txn_2",
            userId,
            amount: 100000,
            type: "INCOME",
            categoryId: "cat_income_001",
            date: new Date("2026-03-10"),
          },
        ],
      });
    });

    afterEach(async () => {
      await prisma.transaction.deleteMany();
    });

    it("should return user transactions", async () => {
      const { req } = createMocks({
        method: "GET",
        headers: { Authorization: `Bearer ${authToken}` },
      });

      const response = await GET(req);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.data).toHaveLength(2);
    });

    it("should filter by type", async () => {
      const { req } = createMocks({
        method: "GET",
        headers: { Authorization: `Bearer ${authToken}` },
        query: { type: "EXPENSE" },
      });

      const response = await GET(req);
      const data = await response.json();

      expect(data.data).toHaveLength(1);
      expect(data.data[0].type).toBe("EXPENSE");
    });
  });
});
```

---

## 5. E2E Tests

### 5.1 Playwright Configuration

```typescript
// playwright.config.ts

import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "html",
  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "Mobile Chrome",
      use: { ...devices["Pixel 5"] },
    },
  ],
  webServer: {
    command: "npm run dev",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
  },
});
```

### 5.2 Auth E2E Tests

```typescript
// tests/e2e/auth.spec.ts

import { test, expect } from "@playwright/test";

test.describe("Authentication", () => {
  test("user can register", async ({ page }) => {
    await page.goto("/register");

    await page.fill('[name="name"]', "Test User");
    await page.fill('[name="email"]', `test${Date.now()}@example.com`);
    await page.fill('[name="password"]', "SecurePass123");

    await page.click('button[type="submit"]');

    await expect(page).toHaveURL("/dashboard");
    await expect(page.locator("text=Dashboard")).toBeVisible();
  });

  test("user can login", async ({ page }) => {
    await page.goto("/login");

    await page.fill('[name="email"]', "existing@example.com");
    await page.fill('[name="password"]', "password123");

    await page.click('button[type="submit"]');

    await expect(page).toHaveURL("/dashboard");
  });

  test("user can logout", async ({ page }) => {
    // Login first
    await page.goto("/login");
    await page.fill('[name="email"]', "existing@example.com");
    await page.fill('[name="password"]', "password123");
    await page.click('button[type="submit"]');

    // Logout
    await page.click('[data-testid="user-menu"]');
    await page.click("text=Keluar");

    await expect(page).toHaveURL("/login");
  });
});
```

### 5.3 Transaction E2E Tests

```typescript
// tests/e2e/transactions.spec.ts

import { test, expect } from "@playwright/test";

test.describe("Transactions", () => {
  test.beforeEach(async ({ page }) => {
    // Login
    await page.goto("/login");
    await page.fill('[name="email"]', "test@example.com");
    await page.fill('[name="password"]', "password123");
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL("/dashboard");
  });

  test("user can add expense", async ({ page }) => {
    await page.goto("/transactions");

    await page.click('button:has-text("Tambah Transaksi")');

    // Fill form
    await page.selectOption('[name="type"]', "EXPENSE");
    await page.fill('[name="amount"]', "50000");
    await page.selectOption('[name="categoryId"]', { label: "Makanan" });
    await page.fill('[name="date"]', "2026-03-10");
    await page.fill('[name="description"]', "Makan siang");

    await page.click('button[type="submit"]');

    // Verify
    await expect(
      page.locator("text=Transaksi berhasil disimpan"),
    ).toBeVisible();
    await expect(page.locator("text=Makan siang")).toBeVisible();
  });

  test("user can filter transactions", async ({ page }) => {
    await page.goto("/transactions");

    await page.selectOption('[data-testid="type-filter"]', "EXPENSE");

    // All visible transactions should be expenses
    const transactions = page.locator('[data-testid="transaction-card"]');
    const count = await transactions.count();

    for (let i = 0; i < count; i++) {
      const amount = await transactions
        .nth(i)
        .locator('[data-testid="amount"]')
        .textContent();
      expect(amount).toContain("-");
    }
  });

  test("user can delete transaction", async ({ page }) => {
    await page.goto("/transactions");

    // Click first transaction
    await page.click('[data-testid="transaction-card"]:first-child');

    // Click delete
    await page.click('button:has-text("Hapus")');

    // Confirm
    await page.click('button:has-text("Konfirmasi")');

    await expect(page.locator("text=Transaksi berhasil dihapus")).toBeVisible();
  });
});
```

---

## 6. Test Data Management

### 6.1 Test Fixtures

```typescript
// tests/fixtures/index.ts

export const testUser = {
  id: "test_user_001",
  name: "Test User",
  email: "test@example.com",
  password: "hashedpassword",
  monthlyIncome: 5000000,
  savingsTarget: 20,
};

export const testCategories = [
  {
    id: "cat_001",
    name: "Food",
    type: "EXPENSE",
    icon: "🍔",
    color: "#f97316",
  },
  {
    id: "cat_002",
    name: "Transport",
    type: "EXPENSE",
    icon: "🚗",
    color: "#3b82f6",
  },
  {
    id: "cat_003",
    name: "Salary",
    type: "INCOME",
    icon: "💰",
    color: "#22c55e",
  },
];

export const testTransactions = [
  {
    id: "txn_001",
    userId: "test_user_001",
    categoryId: "cat_001",
    amount: 50000,
    type: "EXPENSE",
    date: new Date("2026-03-10"),
  },
  // ... more transactions
];
```

### 6.2 Database Seeding

```typescript
// tests/setup/seed.ts

import { prisma } from "@/lib/prisma";
import { testUser, testCategories, testTransactions } from "../fixtures";

export async function seedTestDatabase() {
  await prisma.transaction.deleteMany();
  await prisma.budget.deleteMany();
  await prisma.savingsMode.deleteMany();
  await prisma.user.deleteMany();

  await prisma.user.create({ data: testUser });
  await prisma.category.createMany({ data: testCategories });
  await prisma.transaction.createMany({ data: testTransactions });
}

export async function cleanTestDatabase() {
  await prisma.transaction.deleteMany();
  await prisma.budget.deleteMany();
  await prisma.savingsMode.deleteMany();
  await prisma.user.deleteMany();
}
```

---

## 7. Coverage Requirements

### Minimum Coverage Thresholds

```json
// jest.config.js
{
  "coverageThreshold": {
    "global": {
      "branches": 70,
      "functions": 80,
      "lines": 80,
      "statements": 80
    },
    "./src/lib/": {
      "branches": 90,
      "functions": 95,
      "lines": 95,
      "statements": 95
    }
  }
}
```

---

## 8. CI/CD Integration

### GitHub Actions Workflow

```yaml
# .github/workflows/test.yml

name: Tests

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  unit-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: "18"
          cache: "npm"
      - run: npm ci
      - run: npm run test:unit -- --coverage
      - uses: codecov/codecov-action@v3

  integration-tests:
    runs-on: ubuntu-latest
    services:
      mysql:
        image: mysql:8.0
        env:
          MYSQL_ROOT_PASSWORD: test
          MYSQL_DATABASE: qashfin_test
        ports:
          - 3306:3306
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npx prisma migrate deploy
        env:
          DATABASE_URL: mysql://root:test@localhost:3306/qashfin_test
      - run: npm run test:integration

  e2e-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npm run test:e2e
```

---

_Dokumen ini adalah bagian dari dokumentasi QashFin Project._
