# 🏗️ System Architecture - QashFin

**Version**: 1.0  
**Date**: 10 Maret 2026  
**Status**: Planning

---

## 1. High-Level Architecture

QashFin menggunakan arsitektur **Full-Stack Next.js** dengan pendekatan **API-First** yang memungkinkan clear separation antara frontend dan backend logic.

```
┌─────────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                                │
├─────────────────────────────────────────────────────────────────────┤
│   ┌─────────────────────────────────────────────────────────────┐   │
│   │                    Web Browser                              │   │
│   │  ┌─────────────────────────────────────────────────────┐   │   │
│   │  │           Next.js Frontend (React 18)               │   │   │
│   │  │  ┌─────────┐  ┌──────────┐  ┌───────────────────┐  │   │   │
│   │  │  │  Pages  │  │Components│  │  State (Context)  │  │   │   │
│   │  │  └─────────┘  └──────────┘  └───────────────────┘  │   │   │
│   │  └─────────────────────────────────────────────────────┘   │   │
│   └─────────────────────────────────────────────────────────────┘   │
└───────────────────────────────┬─────────────────────────────────────┘
                                │ HTTPS (REST API)
                                ▼
┌─────────────────────────────────────────────────────────────────────┐
│                         SERVER LAYER                                │
├─────────────────────────────────────────────────────────────────────┤
│   ┌─────────────────────────────────────────────────────────────┐   │
│   │              Next.js API Routes (Node.js)                   │   │
│   │  ┌──────────────────────────────────────────────────────┐  │   │
│   │  │                 API Endpoints                        │  │   │
│   │  │  /api/auth/*  /api/transactions/*  /api/budgets/*   │  │   │
│   │  └──────────────────────────────────────────────────────┘  │   │
│   │                           │                                 │   │
│   │  ┌──────────────────────────────────────────────────────┐  │   │
│   │  │              Business Logic Layer                    │  │   │
│   │  │     Services  │  Validators  │  Helpers              │  │   │
│   │  └──────────────────────────────────────────────────────┘  │   │
│   │                           │                                 │   │
│   │  ┌──────────────────────────────────────────────────────┐  │   │
│   │  │              Data Access Layer (Prisma ORM)          │  │   │
│   │  └──────────────────────────────────────────────────────┘  │   │
│   └───────────────────────────┼─────────────────────────────────┘   │
└───────────────────────────────┼─────────────────────────────────────┘
                                │ Prisma Client
                                ▼
┌─────────────────────────────────────────────────────────────────────┐
│                         DATA LAYER                                  │
├─────────────────────────────────────────────────────────────────────┤
│   ┌─────────────────────────────────────────────────────────────┐   │
│   │                    MySQL Database                           │   │
│   │                                                             │   │
│   │  ┌─────────┐  ┌───────────────┐  ┌──────────────────────┐  │   │
│   │  │  Users  │  │ Transactions  │  │ Budgets/Categories   │  │   │
│   │  └─────────┘  └───────────────┘  └──────────────────────┘  │   │
│   │                                                             │   │
│   └─────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 2. Architecture Patterns

### 2.1 Client-Server Architecture

QashFin menerapkan clean client-server separation:

- **Client**: Responsible untuk UI rendering dan user interaction
- **Server**: Responsible untuk business logic dan data persistence
- **Communication**: Melalui RESTful API endpoints

### 2.2 Feature-Sliced Design (Frontend)

Frontend menggunakan Feature-Sliced Design untuk organising code:

```
src/
├── app/           # Pages & Routing (Next.js App Router)
├── components/    # UI Components (Presentational)
├── features/      # Business Logic (Hooks, Services)
├── lib/           # Utilities & Configurations
├── contexts/      # Global State
└── types/         # TypeScript Definitions
```

### 2.3 Layered Architecture (Backend)

Backend menggunakan layered architecture:

```
API Route Handler (Controller Layer)
        │
        ▼
Business Logic (Service Layer)
        │
        ▼
Data Access (Repository Layer - Prisma)
        │
        ▼
Database (MySQL)
```

---

## 3. Tech Stack Details

### 3.1 Frontend Stack

| Technology          | Version | Purpose                           |
| ------------------- | ------- | --------------------------------- |
| **Next.js**         | 14.x    | React framework dengan App Router |
| **React**           | 18.x    | UI library                        |
| **TypeScript**      | 5.x     | Type safety                       |
| **Tailwind CSS**    | 3.x     | Utility-first styling             |
| **ShadCN UI**       | -       | Component library                 |
| **React Hook Form** | 7.x     | Form management                   |
| **Zod**             | 3.x     | Schema validation                 |
| **Recharts**        | 2.x     | Data visualization                |
| **Lucide React**    | -       | Icon library                      |

### 3.2 Backend Stack

| Technology             | Version | Purpose                |
| ---------------------- | ------- | ---------------------- |
| **Next.js API Routes** | 14.x    | RESTful endpoints      |
| **Prisma**             | 5.x     | ORM & database toolkit |
| **MySQL**              | 8.x     | Database               |
| **JSON Web Tokens**    | 9.x     | Authentication         |
| **bcryptjs**           | 2.x     | Password hashing       |
| **Zod**                | 3.x     | Request validation     |

### 3.3 Development Tools

| Tool              | Purpose         |
| ----------------- | --------------- |
| **ESLint**        | Code linting    |
| **Prettier**      | Code formatting |
| **Husky**         | Git hooks       |
| **Jest**          | Unit testing    |
| **Playwright**    | E2E testing     |
| **Prisma Studio** | Database GUI    |

---

## 4. Data Flow

### 4.1 Read Operation Flow

```
┌──────────────────────────────────────────────────────────────────┐
│ USER ACTION: View Dashboard                                      │
└───────────────────────────┬──────────────────────────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────────────┐
│ 1. Page Component mounts                                         │
│    - useEffect triggers data fetch                               │
│    - Show loading skeleton                                       │
└───────────────────────────┬──────────────────────────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────────────┐
│ 2. Feature Hook (useTransactions)                                │
│    - Call transaction service                                    │
│    - Attach JWT token to request                                 │
└───────────────────────────┬──────────────────────────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────────────┐
│ 3. API Route (/api/transactions)                                 │
│    - Verify JWT token                                            │
│    - Validate query parameters                                   │
└───────────────────────────┬──────────────────────────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────────────┐
│ 4. Prisma Query                                                  │
│    - prisma.transaction.findMany({ where: { userId } })          │
│    - Apply filters & pagination                                  │
└───────────────────────────┬──────────────────────────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────────────┐
│ 5. MySQL Database                                                │
│    - Execute SQL query                                           │
│    - Return results                                              │
└───────────────────────────┬──────────────────────────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────────────┐
│ 6. Response propagates back                                      │
│    - Prisma → API Route → Service → Hook → Component             │
│    - Component updates with data                                 │
│    - UI renders transactions                                     │
└──────────────────────────────────────────────────────────────────┘
```

### 4.2 Write Operation Flow

```
┌──────────────────────────────────────────────────────────────────┐
│ USER ACTION: Add New Expense                                     │
└───────────────────────────┬──────────────────────────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────────────┐
│ 1. Form Submission                                               │
│    - React Hook Form validates client-side                       │
│    - Zod schema validates structure                              │
└───────────────────────────┬──────────────────────────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────────────┐
│ 2. Service Call                                                  │
│    - POST /api/transactions                                      │
│    - Body: { amount, categoryId, date, description }             │
└───────────────────────────┬──────────────────────────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────────────┐
│ 3. API Route Handler                                             │
│    - Verify authentication                                       │
│    - Validate request body (Zod)                                 │
│    - Check business rules (budget limit)                         │
└───────────────────────────┬──────────────────────────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────────────┐
│ 4. Database Transaction                                          │
│    prisma.$transaction([                                         │
│      - Create transaction record                                 │
│      - Update user balance                                       │
│      - Update budget usage                                       │
│    ])                                                            │
└───────────────────────────┬──────────────────────────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────────────┐
│ 5. Response & UI Update                                          │
│    - Return created transaction                                  │
│    - Update React state                                          │
│    - Show success toast                                          │
│    - Refresh dashboard data                                      │
└──────────────────────────────────────────────────────────────────┘
```

---

## 5. Authentication Flow

```
┌──────────────────────────────────────────────────────────────────┐
│                    AUTHENTICATION FLOW                           │
└──────────────────────────────────────────────────────────────────┘

LOGIN:
┌─────────┐      ┌───────────────┐      ┌───────────────┐
│ Client  │──1──▶│ POST /api/    │──2──▶│   Database    │
│         │      │ auth/login    │      │   (verify)    │
└─────────┘      └───────────────┘      └───────────────┘
    ▲                   │                       │
    │                   │3: Generate JWT        │
    │                   ▼                       │
    │            ┌───────────────┐              │
    └────4───────│ Return token  │◀─────────────┘
                 │ + user data   │
                 └───────────────┘

AUTHENTICATED REQUEST:
┌─────────┐      ┌───────────────┐      ┌───────────────┐
│ Client  │──1──▶│ API Endpoint  │──2──▶│ Verify JWT    │
│ (+ JWT) │      │               │      │ Middleware    │
└─────────┘      └───────────────┘      └───────────────┘
    ▲                   │                       │
    │                   │3: Process if valid    │
    │                   ▼                       │
    │            ┌───────────────┐              │
    └────4───────│ Return data   │◀─────────────┘
                 │               │
                 └───────────────┘
```

### JWT Token Structure

```typescript
// Payload
{
  userId: "clx123abc",
  email: "user@example.com",
  name: "User Name",
  iat: 1709856000,    // Issued at
  exp: 1710460800     // Expires (7 days)
}
```

### Token Storage Strategy

| Location        | Pros                | Cons            | Decision |
| --------------- | ------------------- | --------------- | -------- |
| localStorage    | Simple, persistent  | XSS vulnerable  | ❌       |
| sessionStorage  | Auto-clear on close | Tab-specific    | ❌       |
| httpOnly Cookie | Secure, auto-sent   | CSRF concern    | ✅       |
| Memory (React)  | Most secure         | Lost on refresh | Combined |

**Decision**: Use httpOnly cookies for token storage + in-memory user data.

---

## 6. State Management

### 6.1 State Categories

| Type             | Storage      | Example                   |
| ---------------- | ------------ | ------------------------- |
| **Server State** | API + Cache  | Transactions, Budget data |
| **UI State**     | React State  | Modal open, Form values   |
| **Auth State**   | Context      | User, isAuthenticated     |
| **App Settings** | localStorage | Theme, Preferences        |

### 6.2 State Management Strategy

```
┌─────────────────────────────────────────────────────────────────┐
│                     STATE MANAGEMENT                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │                    React Context                          │ │
│  │                                                           │ │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐       │ │
│  │  │AuthContext  │  │ThemeContext │  │ToastContext │       │ │
│  │  │- user       │  │- theme      │  │- toasts[]   │       │ │
│  │  │- login()    │  │- toggle()   │  │- show()     │       │ │
│  │  │- logout()   │  │             │  │- hide()     │       │ │
│  │  └─────────────┘  └─────────────┘  └─────────────┘       │ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │                   Feature Hooks                           │ │
│  │                                                           │ │
│  │  ┌──────────────────┐  ┌──────────────────┐              │ │
│  │  │useTransactions() │  │useBudget()       │              │ │
│  │  │- transactions    │  │- budgets         │              │ │
│  │  │- isLoading       │  │- isLoading       │              │ │
│  │  │- create()        │  │- update()        │              │ │
│  │  │- update()        │  │                  │              │ │
│  │  │- delete()        │  │                  │              │ │
│  │  └──────────────────┘  └──────────────────┘              │ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │                  Component Local State                    │ │
│  │                                                           │ │
│  │  - Form inputs (useState)                                 │ │
│  │  - Modal open/close (useState)                            │ │
│  │  - UI toggles (useState)                                  │ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 7. Security Architecture

### 7.1 Security Layers

```
┌─────────────────────────────────────────────────────────────────┐
│                      SECURITY LAYERS                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Layer 1: TRANSPORT                                             │
│  ├── HTTPS/TLS encryption                                       │
│  └── Secure headers (CSP, HSTS, etc.)                          │
│                                                                 │
│  Layer 2: AUTHENTICATION                                        │
│  ├── JWT token validation                                       │
│  ├── Password hashing (bcrypt)                                  │
│  └── Session management                                         │
│                                                                 │
│  Layer 3: AUTHORIZATION                                         │
│  ├── Route protection                                           │
│  └── Resource ownership check                                   │
│                                                                 │
│  Layer 4: INPUT VALIDATION                                      │
│  ├── Client-side (React Hook Form + Zod)                       │
│  └── Server-side (Zod + custom rules)                          │
│                                                                 │
│  Layer 5: DATA PROTECTION                                       │
│  ├── Parameterized queries (Prisma)                            │
│  ├── Sensitive data encryption                                  │
│  └── Data sanitization                                          │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### 7.2 Security Checklist

- [x] HTTPS enforced
- [x] JWT with proper expiration
- [x] Password hashing (bcrypt, cost factor 12)
- [x] Input validation (client + server)
- [x] SQL injection prevention (Prisma ORM)
- [x] XSS prevention (React + CSP)
- [x] CSRF protection (SameSite cookies)
- [ ] Rate limiting (future)
- [ ] 2FA support (future)

---

## 8. Deployment Architecture

### 8.1 Development Environment

```
┌──────────────────────────────────────────────┐
│              Local Development               │
│                                              │
│  ┌─────────────────┐    ┌─────────────────┐ │
│  │  Next.js Dev    │    │     MySQL       │ │
│  │  localhost:3000 │◄──▶│  localhost:3306 │ │
│  └─────────────────┘    └─────────────────┘ │
│                                              │
│  npm run dev           Docker / XAMPP        │
└──────────────────────────────────────────────┘
```

### 8.2 Production Environment

```
┌──────────────────────────────────────────────────────────────────┐
│                       Production                                 │
│                                                                  │
│  ┌─────────────┐    ┌───────────────┐    ┌─────────────────┐   │
│  │   Vercel    │◄──▶│ Vercel Edge   │    │   PlanetScale   │   │
│  │  (Next.js)  │    │   Functions   │◄──▶│   / Railway     │   │
│  └─────────────┘    └───────────────┘    │   (MySQL)       │   │
│        │                                  └─────────────────┘   │
│        │                                          │              │
│        ▼                                          │              │
│  ┌─────────────┐                                  │              │
│  │   Vercel    │                                  │              │
│  │   CDN       │                                  │              │
│  └─────────────┘                                  │              │
│                                                   │              │
└───────────────────────────────────────────────────┴──────────────┘
```

### 8.3 Environment Configuration

| Environment | Database      | URL            | Notes               |
| ----------- | ------------- | -------------- | ------------------- |
| Development | MySQL (Local) | localhost:3306 | XAMPP/Docker        |
| Staging     | PlanetScale   | \*.pscale.dev  | Preview deployments |
| Production  | PlanetScale   | \*.pscale.com  | Main database       |

---

## 9. Scalability Considerations

### 9.1 Current Design (MVP)

- Single database instance
- Stateless API (JWT)
- Client-side caching
- Optimized queries

### 9.2 Future Scalability Path

```
Phase 1 (Current):
┌─────────┐     ┌─────────┐
│ Next.js │────▶│  MySQL  │
└─────────┘     └─────────┘

Phase 2 (Caching):
┌─────────┐     ┌─────────┐     ┌─────────┐
│ Next.js │────▶│  Redis  │────▶│  MySQL  │
└─────────┘     └─────────┘     └─────────┘

Phase 3 (Read Replicas):
┌─────────┐     ┌─────────────────────┐
│ Next.js │────▶│  MySQL (Primary)    │
└─────────┘     │  └── Replica 1      │
                │  └── Replica 2      │
                └─────────────────────┘
```

---

## 10. Monitoring & Logging

### 10.1 Logging Strategy

```typescript
// Log Levels
const LOG_LEVELS = {
  ERROR: 'Errors that need immediate attention',
  WARN: 'Potential issues',
  INFO: 'Important events (login, transactions)',
  DEBUG: 'Development debugging'
};

// Example log format
{
  timestamp: '2026-03-10T12:00:00Z',
  level: 'INFO',
  service: 'qashfin-api',
  event: 'transaction_created',
  userId: 'clx123abc',
  transactionId: 'trx456def',
  amount: 50000,
  category: 'food'
}
```

### 10.2 Key Metrics to Monitor

| Metric           | Tool             | Alert Threshold |
| ---------------- | ---------------- | --------------- |
| Response Time    | Vercel Analytics | > 500ms         |
| Error Rate       | Sentry           | > 1%            |
| API Availability | UptimeRobot      | < 99.5%         |
| Database Queries | Prisma Metrics   | > 100ms         |

---

## 11. Conclusion

QashFin architecture dirancang dengan prinsip:

1. **Simplicity** - Mudah dipahami dan di-maintain
2. **Scalability** - Dapat berkembang sesuai kebutuhan
3. **Security** - Multiple layers of protection
4. **Performance** - Optimized for user experience
5. **Testability** - Clean separation for testing

Arsitektur ini siap untuk dikembangkan dari MVP hingga production-ready application dengan minimal refactoring.

---

_Dokumen ini adalah bagian dari dokumentasi QashFin Project._
