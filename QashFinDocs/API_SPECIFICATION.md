# 📡 API Specification - QashFin

**Version**: 1.0  
**Date**: 10 Maret 2026  
**Status**: Planning  
**Base URL**: `/api`

---

## 1. Overview

### API Design Principles

- **RESTful**: Resource-based URL structure
- **JSON**: All requests/responses in JSON format
- **JWT Auth**: Bearer token authentication
- **Consistent**: Standard response format
- **Documented**: Clear documentation for each endpoint

### Base Configuration

```
Content-Type: application/json
Authorization: Bearer <token>
```

---

## 2. Response Format

### Success Response

```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Success with Pagination

```json
{
  "success": true,
  "message": "Data retrieved",
  "data": [ ... ],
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

### Error Response

```json
{
  "success": false,
  "message": "Error description",
  "error": "ERROR_CODE",
  "details": [
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ]
}
```

---

## 3. HTTP Status Codes

| Code | Status        | Usage                      |
| ---- | ------------- | -------------------------- |
| 200  | OK            | Successful GET, PUT, PATCH |
| 201  | Created       | Successful POST            |
| 204  | No Content    | Successful DELETE          |
| 400  | Bad Request   | Validation error           |
| 401  | Unauthorized  | Missing/invalid token      |
| 403  | Forbidden     | Insufficient permissions   |
| 404  | Not Found     | Resource not found         |
| 409  | Conflict      | Duplicate resource         |
| 422  | Unprocessable | Business logic error       |
| 500  | Server Error  | Unexpected error           |

---

## 4. Authentication Endpoints

### 4.1 Register

```
POST /api/auth/register
```

**Request Body:**

```json
{
  "name": "Rina Pratiwi",
  "email": "rina@example.com",
  "password": "SecurePass123"
}
```

**Validation:**

| Field    | Rules                         |
| -------- | ----------------------------- |
| name     | Required, 2-100 characters    |
| email    | Required, valid email, unique |
| password | Required, min 8 characters    |

**Success Response (201):**

```json
{
  "success": true,
  "message": "Registration successful",
  "data": {
    "user": {
      "id": "clx123abc",
      "name": "Rina Pratiwi",
      "email": "rina@example.com",
      "createdAt": "2026-03-10T10:00:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Response (409):**

```json
{
  "success": false,
  "message": "Email already registered",
  "error": "EMAIL_EXISTS"
}
```

---

### 4.2 Login

```
POST /api/auth/login
```

**Request Body:**

```json
{
  "email": "rina@example.com",
  "password": "SecurePass123"
}
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "clx123abc",
      "name": "Rina Pratiwi",
      "email": "rina@example.com",
      "monthlyIncome": 5000000,
      "savingsTarget": 20
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Response (401):**

```json
{
  "success": false,
  "message": "Invalid credentials",
  "error": "INVALID_CREDENTIALS"
}
```

---

### 4.3 Get Current User

```
GET /api/auth/me
```

**Headers:**

```
Authorization: Bearer <token>
```

**Success Response (200):**

```json
{
  "success": true,
  "data": {
    "id": "clx123abc",
    "name": "Rina Pratiwi",
    "email": "rina@example.com",
    "monthlyIncome": 5000000,
    "savingsTarget": 20,
    "createdAt": "2026-03-10T10:00:00.000Z"
  }
}
```

---

### 4.4 Update Profile

```
PATCH /api/auth/profile
```

**Request Body:**

```json
{
  "name": "Rina Pratiwi Updated",
  "monthlyIncome": 6000000,
  "savingsTarget": 25
}
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Profile updated",
  "data": {
    "id": "clx123abc",
    "name": "Rina Pratiwi Updated",
    "email": "rina@example.com",
    "monthlyIncome": 6000000,
    "savingsTarget": 25
  }
}
```

---

### 4.5 Change Password

```
POST /api/auth/change-password
```

**Request Body:**

```json
{
  "currentPassword": "OldPass123",
  "newPassword": "NewSecurePass456"
}
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Password changed successfully"
}
```

---

## 5. Transaction Endpoints

### 5.1 List Transactions

```
GET /api/transactions
```

**Query Parameters:**

| Param      | Type   | Description                            |
| ---------- | ------ | -------------------------------------- |
| page       | number | Page number (default: 1)               |
| limit      | number | Items per page (default: 20, max: 100) |
| type       | string | Filter by type: INCOME, EXPENSE        |
| categoryId | string | Filter by category ID                  |
| startDate  | string | Filter from date (ISO 8601)            |
| endDate    | string | Filter to date (ISO 8601)              |
| sortBy     | string | Sort field: date, amount, createdAt    |
| order      | string | Sort order: asc, desc                  |

**Example:**

```
GET /api/transactions?type=EXPENSE&startDate=2026-03-01&endDate=2026-03-31&page=1&limit=20
```

**Success Response (200):**

```json
{
  "success": true,
  "data": [
    {
      "id": "txn_001",
      "amount": 50000,
      "type": "EXPENSE",
      "description": "Makan siang",
      "date": "2026-03-10",
      "isNonEssential": false,
      "category": {
        "id": "cat_expense_001",
        "name": "Makanan",
        "icon": "🍔",
        "color": "#f97316"
      },
      "createdAt": "2026-03-10T12:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 45,
    "totalPages": 3,
    "hasNext": true,
    "hasPrev": false
  }
}
```

---

### 5.2 Get Transaction by ID

```
GET /api/transactions/:id
```

**Success Response (200):**

```json
{
  "success": true,
  "data": {
    "id": "txn_001",
    "amount": 50000,
    "type": "EXPENSE",
    "description": "Makan siang",
    "date": "2026-03-10",
    "isNonEssential": false,
    "category": {
      "id": "cat_expense_001",
      "name": "Makanan",
      "icon": "🍔",
      "color": "#f97316"
    },
    "createdAt": "2026-03-10T12:00:00.000Z",
    "updatedAt": "2026-03-10T12:00:00.000Z"
  }
}
```

---

### 5.3 Create Transaction

```
POST /api/transactions
```

**Request Body:**

```json
{
  "amount": 50000,
  "type": "EXPENSE",
  "categoryId": "cat_expense_001",
  "date": "2026-03-10",
  "description": "Makan siang",
  "isNonEssential": false
}
```

**Validation:**

| Field          | Rules                       |
| -------------- | --------------------------- |
| amount         | Required, positive number   |
| type           | Required, INCOME or EXPENSE |
| categoryId     | Required, valid category ID |
| date           | Required, valid date        |
| description    | Optional, max 255 chars     |
| isNonEssential | Optional, boolean           |

**Success Response (201):**

```json
{
  "success": true,
  "message": "Transaction created successfully",
  "data": {
    "id": "txn_002",
    "amount": 50000,
    "type": "EXPENSE",
    "description": "Makan siang",
    "date": "2026-03-10",
    "isNonEssential": false,
    "category": {
      "id": "cat_expense_001",
      "name": "Makanan",
      "icon": "🍔",
      "color": "#f97316"
    },
    "budgetWarning": {
      "status": "WARNING",
      "usagePercentage": 85,
      "remaining": 225000,
      "message": "Budget makanan sudah mencapai 85%"
    }
  }
}
```

---

### 5.4 Update Transaction

```
PATCH /api/transactions/:id
```

**Request Body:**

```json
{
  "amount": 75000,
  "description": "Makan siang + kopi"
}
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Transaction updated",
  "data": {
    "id": "txn_002",
    "amount": 75000,
    "type": "EXPENSE",
    "description": "Makan siang + kopi",
    "date": "2026-03-10",
    "category": { ... },
    "updatedAt": "2026-03-10T14:00:00.000Z"
  }
}
```

---

### 5.5 Delete Transaction

```
DELETE /api/transactions/:id
```

**Success Response (204):**

No content

---

## 6. Budget Endpoints

### 6.1 List Budgets

```
GET /api/budgets
```

**Query Parameters:**

| Param  | Type   | Description               |
| ------ | ------ | ------------------------- |
| period | string | Month period (YYYY-MM-01) |

**Example:**

```
GET /api/budgets?period=2026-03-01
```

**Success Response (200):**

```json
{
  "success": true,
  "data": [
    {
      "id": "bgt_001",
      "amount": 1500000,
      "spent": 850000,
      "remaining": 650000,
      "usagePercentage": 56.67,
      "warningAt": 80,
      "status": "OK",
      "period": "2026-03-01",
      "category": {
        "id": "cat_expense_001",
        "name": "Makanan",
        "icon": "🍔",
        "color": "#f97316"
      }
    }
  ],
  "summary": {
    "totalBudget": 3500000,
    "totalSpent": 1750000,
    "totalRemaining": 1750000,
    "overallUsage": 50.0
  }
}
```

---

### 6.2 Create/Update Budget

```
POST /api/budgets
```

**Request Body:**

```json
{
  "categoryId": "cat_expense_001",
  "amount": 1500000,
  "period": "2026-03-01",
  "warningAt": 80
}
```

**Success Response (201 or 200):**

```json
{
  "success": true,
  "message": "Budget saved",
  "data": {
    "id": "bgt_001",
    "amount": 1500000,
    "spent": 0,
    "period": "2026-03-01",
    "warningAt": 80,
    "category": { ... }
  }
}
```

---

### 6.3 Delete Budget

```
DELETE /api/budgets/:id
```

**Success Response (204):**

No content

---

## 7. Category Endpoints

### 7.1 List Categories

```
GET /api/categories
```

**Query Parameters:**

| Param | Type   | Description       |
| ----- | ------ | ----------------- |
| type  | string | INCOME or EXPENSE |

**Success Response (200):**

```json
{
  "success": true,
  "data": [
    {
      "id": "cat_expense_001",
      "name": "Makanan",
      "type": "EXPENSE",
      "icon": "🍔",
      "color": "#f97316",
      "isEssential": true,
      "isDefault": true
    }
  ]
}
```

---

## 8. Analytics Endpoints

### 8.1 Monthly Summary

```
GET /api/analytics/summary
```

**Query Parameters:**

| Param | Type   | Description                   |
| ----- | ------ | ----------------------------- |
| year  | number | Year (default: current)       |
| month | number | Month 1-12 (default: current) |

**Success Response (200):**

```json
{
  "success": true,
  "data": {
    "period": {
      "year": 2026,
      "month": 3,
      "label": "Maret 2026"
    },
    "income": {
      "total": 5000000,
      "count": 1,
      "change": 0
    },
    "expense": {
      "total": 2500000,
      "count": 45,
      "change": -15.5
    },
    "balance": {
      "current": 2500000,
      "change": 10.2
    },
    "savings": {
      "target": 1000000,
      "actual": 700000,
      "percentage": 70
    }
  }
}
```

---

### 8.2 Category Breakdown

```
GET /api/analytics/categories
```

**Query Parameters:**

| Param | Type   | Description       |
| ----- | ------ | ----------------- |
| year  | number | Year              |
| month | number | Month             |
| type  | string | INCOME or EXPENSE |

**Success Response (200):**

```json
{
  "success": true,
  "data": [
    {
      "category": {
        "id": "cat_expense_001",
        "name": "Makanan",
        "icon": "🍔",
        "color": "#f97316"
      },
      "total": 1200000,
      "count": 25,
      "percentage": 48.0
    },
    {
      "category": {
        "id": "cat_expense_002",
        "name": "Transportasi",
        "icon": "🚗",
        "color": "#3b82f6"
      },
      "total": 400000,
      "count": 10,
      "percentage": 16.0
    }
  ]
}
```

---

### 8.3 Daily Spending

```
GET /api/analytics/daily
```

**Query Parameters:**

| Param | Type   | Description |
| ----- | ------ | ----------- |
| year  | number | Year        |
| month | number | Month       |

**Success Response (200):**

```json
{
  "success": true,
  "data": [
    {
      "date": "2026-03-01",
      "income": 5000000,
      "expense": 0
    },
    {
      "date": "2026-03-02",
      "income": 0,
      "expense": 85000
    }
  ]
}
```

---

### 8.4 Non-Essential Spending

```
GET /api/analytics/non-essential
```

**Query Parameters:**

| Param | Type   | Description |
| ----- | ------ | ----------- |
| year  | number | Year        |
| month | number | Month       |

**Success Response (200):**

```json
{
  "success": true,
  "data": {
    "total": 450000,
    "count": 12,
    "percentageOfTotal": 18.0,
    "categories": [
      {
        "name": "Hiburan",
        "icon": "🎮",
        "total": 200000,
        "count": 5
      },
      {
        "name": "Belanja",
        "icon": "🛒",
        "total": 250000,
        "count": 7
      }
    ]
  }
}
```

---

## 9. Savings Mode Endpoints

### 9.1 Get Savings Mode Status

```
GET /api/savings-mode
```

**Success Response (200):**

```json
{
  "success": true,
  "data": {
    "isActive": true,
    "activatedAt": "2026-03-15T08:00:00.000Z",
    "threshold": 500000,
    "dailyAllowance": 75000,
    "daysRemaining": 16,
    "currentBalance": 450000
  }
}
```

---

### 9.2 Update Savings Mode Settings

```
PATCH /api/savings-mode
```

**Request Body:**

```json
{
  "threshold": 600000
}
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Settings updated",
  "data": {
    "isActive": false,
    "threshold": 600000,
    "dailyAllowance": 0
  }
}
```

---

### 9.3 Deactivate Savings Mode

```
POST /api/savings-mode/deactivate
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Savings mode deactivated"
}
```

---

## 10. Error Codes Reference

| Code                    | Description               |
| ----------------------- | ------------------------- |
| `VALIDATION_ERROR`      | Request validation failed |
| `UNAUTHORIZED`          | Not authenticated         |
| `INVALID_TOKEN`         | Token is invalid/expired  |
| `INVALID_CREDENTIALS`   | Wrong email/password      |
| `EMAIL_EXISTS`          | Email already registered  |
| `USER_NOT_FOUND`        | User doesn't exist        |
| `TRANSACTION_NOT_FOUND` | Transaction doesn't exist |
| `BUDGET_NOT_FOUND`      | Budget doesn't exist      |
| `CATEGORY_NOT_FOUND`    | Category doesn't exist    |
| `FORBIDDEN`             | Not allowed to access     |
| `SERVER_ERROR`          | Unexpected server error   |

---

## 11. Rate Limiting

```
Limits:
- 100 requests per minute per IP
- 1000 requests per hour per user

Headers:
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1709280000
```

---

_Dokumen ini adalah bagian dari dokumentasi QashFin Project._
