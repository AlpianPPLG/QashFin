# 🗄️ Entity Relationship Diagram - QashFin

**Version**: 1.0  
**Date**: 10 Maret 2026  
**Status**: Planning

---

## 1. ERD Overview

### High-Level Entity Diagram

```
┌────────────────┐       ┌─────────────────┐
│     User       │       │    Category     │
├────────────────┤       ├─────────────────┤
│ PK id          │       │ PK id           │
│    email       │       │    name         │
│    name        │       │    type         │
│    password    │       │    icon         │
│    monthlyIncome│      │    color        │
│    savingsTarget│      │    isEssential  │
│    createdAt   │       │    isDefault    │
│    updatedAt   │       │    createdAt    │
│    deletedAt   │       └────────┬────────┘
└───────┬────────┘                │
        │                         │
        │ 1:N                     │ 1:N
        ▼                         ▼
┌────────────────┐       ┌─────────────────┐
│  Transaction   │◄──────│     Budget      │
├────────────────┤       ├─────────────────┤
│ PK id          │       │ PK id           │
│ FK userId      │       │ FK userId       │
│ FK categoryId  │       │ FK categoryId   │
│    amount      │       │    amount       │
│    type        │       │    spent        │
│    description │       │    period       │
│    date        │       │    warningAt    │
│    isNonEssential│     │    createdAt    │
│    createdAt   │       │    updatedAt    │
│    updatedAt   │       └─────────────────┘
└────────────────┘

┌────────────────┐
│  SavingsMode   │
├────────────────┤
│ PK id          │
│ FK userId (1:1)│
│    isActive    │
│    activatedAt │
│    threshold   │
│    dailyAllowance│
│    createdAt   │
│    updatedAt   │
└────────────────┘
```

---

## 2. Entity Definitions

### 2.1 User Entity

```
┌──────────────────────────────────────────────────────────────────┐
│                           USER                                   │
├──────────────────────────────────────────────────────────────────┤
│ Field          │ Type          │ Constraints                    │
├────────────────┼───────────────┼────────────────────────────────┤
│ id             │ VARCHAR(36)   │ PK, CUID                       │
│ email          │ VARCHAR(255)  │ UNIQUE, NOT NULL               │
│ name           │ VARCHAR(100)  │ NOT NULL                       │
│ password       │ VARCHAR(255)  │ NOT NULL (hashed)              │
│ monthlyIncome  │ INT           │ DEFAULT 0                      │
│ savingsTarget  │ INT           │ DEFAULT 10 (percentage)        │
│ createdAt      │ DATETIME      │ DEFAULT CURRENT_TIMESTAMP      │
│ updatedAt      │ DATETIME      │ ON UPDATE                      │
│ deletedAt      │ DATETIME      │ NULLABLE (soft delete)         │
└────────────────┴───────────────┴────────────────────────────────┘

Relationships:
- Has many Transactions (1:N)
- Has many Budgets (1:N)
- Has one SavingsMode (1:1)

Indexes:
- email (UNIQUE)
```

### 2.2 Category Entity

```
┌──────────────────────────────────────────────────────────────────┐
│                          CATEGORY                                │
├──────────────────────────────────────────────────────────────────┤
│ Field          │ Type          │ Constraints                    │
├────────────────┼───────────────┼────────────────────────────────┤
│ id             │ VARCHAR(36)   │ PK, CUID                       │
│ name           │ VARCHAR(100)  │ NOT NULL                       │
│ type           │ ENUM          │ INCOME, EXPENSE                │
│ icon           │ VARCHAR(10)   │ Emoji icon                     │
│ color          │ VARCHAR(7)    │ Hex color (#RRGGBB)            │
│ isEssential    │ BOOLEAN       │ DEFAULT FALSE                  │
│ isDefault      │ BOOLEAN       │ DEFAULT FALSE                  │
│ createdAt      │ DATETIME      │ DEFAULT CURRENT_TIMESTAMP      │
└────────────────┴───────────────┴────────────────────────────────┘

Relationships:
- Has many Transactions (1:N)
- Has many Budgets (1:N)

Indexes:
- (name, type) UNIQUE
```

### 2.3 Transaction Entity

```
┌──────────────────────────────────────────────────────────────────┐
│                        TRANSACTION                               │
├──────────────────────────────────────────────────────────────────┤
│ Field          │ Type          │ Constraints                    │
├────────────────┼───────────────┼────────────────────────────────┤
│ id             │ VARCHAR(36)   │ PK, CUID                       │
│ userId         │ VARCHAR(36)   │ FK -> users.id, NOT NULL       │
│ categoryId     │ VARCHAR(36)   │ FK -> categories.id, NOT NULL  │
│ amount         │ INT           │ NOT NULL (stored in rupiah)    │
│ type           │ ENUM          │ INCOME, EXPENSE                │
│ description    │ VARCHAR(255)  │ NULLABLE                       │
│ date           │ DATE          │ NOT NULL                       │
│ isNonEssential │ BOOLEAN       │ DEFAULT FALSE                  │
│ createdAt      │ DATETIME      │ DEFAULT CURRENT_TIMESTAMP      │
│ updatedAt      │ DATETIME      │ ON UPDATE                      │
└────────────────┴───────────────┴────────────────────────────────┘

Relationships:
- Belongs to User (N:1)
- Belongs to Category (N:1)

Indexes:
- userId
- categoryId
- date
- (userId, date) composite
```

### 2.4 Budget Entity

```
┌──────────────────────────────────────────────────────────────────┐
│                          BUDGET                                  │
├──────────────────────────────────────────────────────────────────┤
│ Field          │ Type          │ Constraints                    │
├────────────────┼───────────────┼────────────────────────────────┤
│ id             │ VARCHAR(36)   │ PK, CUID                       │
│ userId         │ VARCHAR(36)   │ FK -> users.id, NOT NULL       │
│ categoryId     │ VARCHAR(36)   │ FK -> categories.id, NOT NULL  │
│ amount         │ INT           │ NOT NULL (budget limit)        │
│ spent          │ INT           │ DEFAULT 0 (current spent)      │
│ period         │ DATE          │ NOT NULL (first day of month)  │
│ warningAt      │ INT           │ DEFAULT 80 (percentage)        │
│ createdAt      │ DATETIME      │ DEFAULT CURRENT_TIMESTAMP      │
│ updatedAt      │ DATETIME      │ ON UPDATE                      │
└────────────────┴───────────────┴────────────────────────────────┘

Relationships:
- Belongs to User (N:1)
- Belongs to Category (N:1)

Indexes:
- (userId, categoryId, period) UNIQUE
- userId
```

### 2.5 SavingsMode Entity

```
┌──────────────────────────────────────────────────────────────────┐
│                       SAVINGS_MODE                               │
├──────────────────────────────────────────────────────────────────┤
│ Field          │ Type          │ Constraints                    │
├────────────────┼───────────────┼────────────────────────────────┤
│ id             │ VARCHAR(36)   │ PK, CUID                       │
│ userId         │ VARCHAR(36)   │ FK -> users.id, UNIQUE         │
│ isActive       │ BOOLEAN       │ DEFAULT FALSE                  │
│ activatedAt    │ DATETIME      │ NULLABLE                       │
│ threshold      │ INT           │ DEFAULT 500000                 │
│ dailyAllowance │ INT           │ DEFAULT 0                      │
│ createdAt      │ DATETIME      │ DEFAULT CURRENT_TIMESTAMP      │
│ updatedAt      │ DATETIME      │ ON UPDATE                      │
└────────────────┴───────────────┴────────────────────────────────┘

Relationships:
- Belongs to User (1:1)

Indexes:
- userId UNIQUE
```

---

## 3. Relationship Diagram

### Cardinality

```
USER ──────────┬───────── 1:N ───────── TRANSACTION
               │
               ├───────── 1:N ───────── BUDGET
               │
               └───────── 1:1 ───────── SAVINGS_MODE


CATEGORY ─────┬───────── 1:N ───────── TRANSACTION
              │
              └───────── 1:N ───────── BUDGET
```

### Relationship Matrix

| Entity          | User | Category | Transaction | Budget | SavingsMode |
| --------------- | ---- | -------- | ----------- | ------ | ----------- |
| **User**        | -    | -        | 1:N         | 1:N    | 1:1         |
| **Category**    | -    | -        | 1:N         | 1:N    | -           |
| **Transaction** | N:1  | N:1      | -           | -      | -           |
| **Budget**      | N:1  | N:1      | -           | -      | -           |
| **SavingsMode** | 1:1  | -        | -           | -      | -           |

---

## 4. Detailed ERD (Mermaid)

```mermaid
erDiagram
    USER ||--o{ TRANSACTION : has
    USER ||--o{ BUDGET : has
    USER ||--o| SAVINGS_MODE : has
    CATEGORY ||--o{ TRANSACTION : categorizes
    CATEGORY ||--o{ BUDGET : categorizes

    USER {
        varchar(36) id PK
        varchar(255) email UK
        varchar(100) name
        varchar(255) password
        int monthlyIncome
        int savingsTarget
        datetime createdAt
        datetime updatedAt
        datetime deletedAt
    }

    CATEGORY {
        varchar(36) id PK
        varchar(100) name
        enum type "INCOME|EXPENSE"
        varchar(10) icon
        varchar(7) color
        boolean isEssential
        boolean isDefault
        datetime createdAt
    }

    TRANSACTION {
        varchar(36) id PK
        varchar(36) userId FK
        varchar(36) categoryId FK
        int amount
        enum type "INCOME|EXPENSE"
        varchar(255) description
        date date
        boolean isNonEssential
        datetime createdAt
        datetime updatedAt
    }

    BUDGET {
        varchar(36) id PK
        varchar(36) userId FK
        varchar(36) categoryId FK
        int amount
        int spent
        date period
        int warningAt
        datetime createdAt
        datetime updatedAt
    }

    SAVINGS_MODE {
        varchar(36) id PK
        varchar(36) userId FK_UK
        boolean isActive
        datetime activatedAt
        int threshold
        int dailyAllowance
        datetime createdAt
        datetime updatedAt
    }
```

---

## 5. Index Strategy

### Primary Keys

| Table         | Primary Key | Type              |
| ------------- | ----------- | ----------------- |
| users         | id          | CUID (VARCHAR 36) |
| categories    | id          | CUID (VARCHAR 36) |
| transactions  | id          | CUID (VARCHAR 36) |
| budgets       | id          | CUID (VARCHAR 36) |
| savings_modes | id          | CUID (VARCHAR 36) |

### Foreign Keys

| Table         | Column     | References    | On Delete |
| ------------- | ---------- | ------------- | --------- |
| transactions  | userId     | users.id      | CASCADE   |
| transactions  | categoryId | categories.id | RESTRICT  |
| budgets       | userId     | users.id      | CASCADE   |
| budgets       | categoryId | categories.id | RESTRICT  |
| savings_modes | userId     | users.id      | CASCADE   |

### Additional Indexes

| Table        | Index Name          | Columns          | Purpose             |
| ------------ | ------------------- | ---------------- | ------------------- |
| users        | idx_users_email     | email            | Login lookup        |
| transactions | idx_trans_user      | userId           | User's transactions |
| transactions | idx_trans_date      | date             | Date filtering      |
| transactions | idx_trans_category  | categoryId       | Category filtering  |
| transactions | idx_trans_user_date | (userId, date)   | User + date query   |
| budgets      | idx_budget_user     | userId           | User's budgets      |
| budgets      | idx_budget_period   | (userId, period) | Monthly lookup      |
| categories   | idx_cat_type        | type             | Type filtering      |

---

## 6. Data Types & Constraints

### Amount Storage

```
Amount stored as: INT (smallest currency unit - Rupiah)
Example: Rp 1.250.000 → 1250000

Pros:
- No floating point precision issues
- Efficient storage
- Fast calculations
```

### Date/Time Storage

```
createdAt: DATETIME - Record creation time
updatedAt: DATETIME - Last modification time
date: DATE - Transaction date (no time)
period: DATE - Budget period (first day of month)
```

### Soft Delete

```
User table has: deletedAt DATETIME NULL

Soft deleted users:
- Cannot login
- Transactions preserved for audit
- Can be restored if needed
```

---

## 7. Default Categories

### Expense Categories

| Name         | Icon | Color   | Essential |
| ------------ | ---- | ------- | --------- |
| Makanan      | 🍔   | #f97316 | Yes       |
| Transportasi | 🚗   | #3b82f6 | Yes       |
| Belanja      | 🛒   | #ec4899 | No        |
| Tagihan      | 💡   | #8b5cf6 | Yes       |
| Hiburan      | 🎮   | #06b6d4 | No        |
| Kesehatan    | 💊   | #22c55e | Yes       |
| Pendidikan   | 📚   | #eab308 | Yes       |
| Lainnya      | 📦   | #6b7280 | No        |

### Income Categories

| Name      | Icon | Color   | Essential |
| --------- | ---- | ------- | --------- |
| Gaji      | 💰   | #22c55e | -         |
| Freelance | 💻   | #3b82f6 | -         |
| Investasi | 📈   | #8b5cf6 | -         |
| Bonus     | 🎁   | #f59e0b | -         |
| Lainnya   | 💵   | #6b7280 | -         |

---

## 8. Query Patterns

### Common Queries

```sql
-- Get user's monthly transactions
SELECT t.*, c.name as category_name, c.icon, c.color
FROM transactions t
JOIN categories c ON t.categoryId = c.id
WHERE t.userId = ?
  AND MONTH(t.date) = ?
  AND YEAR(t.date) = ?
ORDER BY t.date DESC;

-- Get monthly spending by category
SELECT c.name, c.icon, c.color, SUM(t.amount) as total
FROM transactions t
JOIN categories c ON t.categoryId = c.id
WHERE t.userId = ?
  AND t.type = 'EXPENSE'
  AND MONTH(t.date) = ?
  AND YEAR(t.date) = ?
GROUP BY c.id
ORDER BY total DESC;

-- Check budget status
SELECT b.*, c.name as category_name, c.icon,
       (b.spent / b.amount * 100) as percentage
FROM budgets b
JOIN categories c ON b.categoryId = c.id
WHERE b.userId = ?
  AND b.period = ?;

-- Calculate current balance
SELECT
  SUM(CASE WHEN type = 'INCOME' THEN amount ELSE 0 END) as totalIncome,
  SUM(CASE WHEN type = 'EXPENSE' THEN amount ELSE 0 END) as totalExpense,
  SUM(CASE WHEN type = 'INCOME' THEN amount ELSE -amount END) as balance
FROM transactions
WHERE userId = ?;
```

---

## 9. Data Integrity Rules

### Business Rules

1. **Transaction Amount**: Must be positive
2. **Budget Period**: Must be first day of month
3. **Budget Spent**: Cannot be negative
4. **User Email**: Must be unique
5. **Category Name + Type**: Must be unique
6. **SavingsMode per User**: Maximum one record

### Validation Rules

```typescript
// Transaction
amount > 0
type IN ('INCOME', 'EXPENSE')
date <= CURRENT_DATE

// Budget
amount > 0
warningAt BETWEEN 1 AND 100
period DAY = 1

// User
email IS VALID EMAIL
password.length >= 8
savingsTarget BETWEEN 0 AND 100
```

---

## 10. Migration Notes

### Initial Schema Creation

```
1. Create database: qashfin
2. Create tables in order:
   - users
   - categories
   - transactions
   - budgets
   - savings_modes
3. Insert default categories
4. Create indexes
```

### Future Considerations

```
Potential additions:
- Recurring transactions table
- Tags/Labels table (many-to-many)
- Notifications table
- Goals/Targets table
- Multi-currency support
```

---

_Dokumen ini adalah bagian dari dokumentasi QashFin Project._
