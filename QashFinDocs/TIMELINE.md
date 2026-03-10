# 📅 Project Timeline - QashFin

**Version**: 1.0  
**Date**: 10 Maret 2026  
**Duration**: 5 Minggu (35 Hari Kerja)  
**Status**: Planning

---

## 1. Timeline Overview

```
┌────────────────────────────────────────────────────────────────────────────┐
│ WEEK 1: Foundation & Setup                                                  │
├────────────────────────────────────────────────────────────────────────────┤
│ WEEK 2: Core Features                                                       │
├────────────────────────────────────────────────────────────────────────────┤
│ WEEK 3: Advanced Features                                                   │
├────────────────────────────────────────────────────────────────────────────┤
│ WEEK 4: Testing & Refinement                                                │
├────────────────────────────────────────────────────────────────────────────┤
│ WEEK 5: Deployment & Launch                                                 │
└────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Week 1: Foundation & Setup

**Objective**: Setup project infrastructure dan core sistem

### Day 1-2: Project Initialization

| Task                                           | Hours | Status |
| ---------------------------------------------- | ----- | ------ |
| Setup Next.js 14 project dengan App Router     | 2     | ⬜     |
| Konfigurasi TypeScript strict mode             | 1     | ⬜     |
| Setup Tailwind CSS + ShadCN UI                 | 2     | ⬜     |
| Konfigurasi ESLint + Prettier                  | 1     | ⬜     |
| Setup folder structure (Feature-Sliced Design) | 2     | ⬜     |
| Konfigurasi path aliases (@/)                  | 0.5   | ⬜     |
| Initialize Git repository                      | 0.5   | ⬜     |
| Setup .env files                               | 1     | ⬜     |

**Deliverables**:

- ✅ Running Next.js development server
- ✅ Configured development environment
- ✅ Git repository initialized

### Day 3-4: Database Setup

| Task                                     | Hours | Status |
| ---------------------------------------- | ----- | ------ |
| Install MySQL 8 (local)                  | 1     | ⬜     |
| Create database schema dari database.sql | 1     | ⬜     |
| Setup Prisma ORM                         | 1     | ⬜     |
| Generate Prisma schema dari database     | 2     | ⬜     |
| Setup Prisma client                      | 1     | ⬜     |
| Test database connection                 | 1     | ⬜     |
| Create seed data script                  | 3     | ⬜     |
| Verify stored procedures & triggers      | 2     | ⬜     |

**Deliverables**:

- ✅ Working MySQL database with schema
- ✅ Prisma ORM connected
- ✅ Seed data populated

### Day 5: Authentication Foundation

| Task                                    | Hours | Status |
| --------------------------------------- | ----- | ------ |
| Setup bcryptjs untuk password hashing   | 1     | ⬜     |
| Implement JWT token generation          | 2     | ⬜     |
| Create auth middleware untuk API routes | 2     | ⬜     |
| Setup AuthContext provider              | 2     | ⬜     |
| Implement protected route HOC           | 1     | ⬜     |

**Deliverables**:

- ✅ JWT authentication system
- ✅ Auth context ready

---

## 3. Week 2: Core Features

**Objective**: Implement authentication dan transaction management

### Day 6-7: Complete Authentication

| Task                            | Hours | Status |
| ------------------------------- | ----- | ------ |
| Create Register API endpoint    | 2     | ⬜     |
| Create Login API endpoint       | 2     | ⬜     |
| Create Register page UI         | 3     | ⬜     |
| Create Login page UI            | 2     | ⬜     |
| Setup Zod validation schemas    | 2     | ⬜     |
| Implement form validation       | 2     | ⬜     |
| Handle auth errors dengan toast | 1     | ⬜     |
| Test auth flow end-to-end       | 2     | ⬜     |

**Deliverables**:

- ✅ Working registration
- ✅ Working login/logout
- ✅ Protected routes functional

### Day 8-9: App Layout & Navigation

| Task                                  | Hours | Status |
| ------------------------------------- | ----- | ------ |
| Create Sidebar component              | 3     | ⬜     |
| Create Header component               | 2     | ⬜     |
| Create main app layout                | 2     | ⬜     |
| Implement responsive sidebar (mobile) | 2     | ⬜     |
| Setup navigation links                | 1     | ⬜     |
| Create user menu dropdown             | 2     | ⬜     |
| Add active link highlighting          | 1     | ⬜     |
| Implement loading states              | 1     | ⬜     |

**Deliverables**:

- ✅ Responsive app shell
- ✅ Working navigation

### Day 10: Transaction API & Service

| Task                                         | Hours | Status |
| -------------------------------------------- | ----- | ------ |
| Create GET /api/transactions endpoint        | 2     | ⬜     |
| Create POST /api/transactions endpoint       | 2     | ⬜     |
| Create PUT /api/transactions/:id endpoint    | 2     | ⬜     |
| Create DELETE /api/transactions/:id endpoint | 1     | ⬜     |
| Implement pagination logic                   | 1     | ⬜     |
| Add filtering (type, category, date)         | 2     | ⬜     |
| Create transaction service                   | 2     | ⬜     |

**Deliverables**:

- ✅ Complete transaction CRUD API
- ✅ Pagination working

---

## 4. Week 3: Transaction UI & Budgeting

**Objective**: Complete transaction management dan budget system

### Day 11-12: Transaction UI

| Task                              | Hours | Status |
| --------------------------------- | ----- | ------ |
| Create TransactionCard component  | 2     | ⬜     |
| Create TransactionList component  | 2     | ⬜     |
| Create TransactionForm component  | 3     | ⬜     |
| Create category selector          | 2     | ⬜     |
| Implement add transaction dialog  | 2     | ⬜     |
| Implement edit transaction dialog | 2     | ⬜     |
| Implement delete confirmation     | 1     | ⬜     |
| Add transaction filters UI        | 2     | ⬜     |

**Deliverables**:

- ✅ Transaction listing page
- ✅ Add/Edit/Delete transactions

### Day 13: Dashboard

| Task                                     | Hours | Status |
| ---------------------------------------- | ----- | ------ |
| Create StatCard component                | 1     | ⬜     |
| Create dashboard layout                  | 2     | ⬜     |
| Implement balance calculation            | 1     | ⬜     |
| Implement monthly income/expense summary | 2     | ⬜     |
| Create recent transactions widget        | 2     | ⬜     |
| Add loading skeletons                    | 1     | ⬜     |
| Create empty state components            | 1     | ⬜     |

**Deliverables**:

- ✅ Dashboard with summary cards
- ✅ Quick overview of user finances

### Day 14-15: Budget System

| Task                                         | Hours | Status |
| -------------------------------------------- | ----- | ------ |
| Create GET /api/budgets endpoint             | 2     | ⬜     |
| Create POST /api/budgets endpoint            | 2     | ⬜     |
| Create PUT /api/budgets/:id endpoint         | 1     | ⬜     |
| Create DELETE /api/budgets/:id endpoint      | 1     | ⬜     |
| Calculate budget spent (via trigger/service) | 2     | ⬜     |
| Create BudgetCard component                  | 2     | ⬜     |
| Create BudgetProgress component              | 2     | ⬜     |
| Create budget form dialog                    | 2     | ⬜     |
| Implement budget listing page                | 2     | ⬜     |

**Deliverables**:

- ✅ Budget CRUD functionality
- ✅ Budget usage tracking

---

## 5. Week 4: Analytics & Savings Mode

**Objective**: Implement analytics dan savings mode feature

### Day 16-17: Analytics API & Charts

| Task                                           | Hours | Status |
| ---------------------------------------------- | ----- | ------ |
| Create /api/analytics/summary endpoint         | 2     | ⬜     |
| Create /api/analytics/categories endpoint      | 2     | ⬜     |
| Create /api/analytics/daily endpoint           | 2     | ⬜     |
| Create /api/analytics/non-essential endpoint   | 2     | ⬜     |
| Setup Recharts library                         | 1     | ⬜     |
| Create AreaChart component (spending trend)    | 3     | ⬜     |
| Create PieChart component (category breakdown) | 2     | ⬜     |
| Create BarChart component (daily summary)      | 2     | ⬜     |

**Deliverables**:

- ✅ Analytics API endpoints
- ✅ Chart components ready

### Day 18: Analytics Page

| Task                                 | Hours | Status |
| ------------------------------------ | ----- | ------ |
| Create analytics page layout         | 2     | ⬜     |
| Implement spending trend chart       | 2     | ⬜     |
| Implement category breakdown         | 2     | ⬜     |
| Add date range filter                | 2     | ⬜     |
| Create non-essential spending widget | 2     | ⬜     |

**Deliverables**:

- ✅ Complete analytics page

### Day 19-20: Savings Mode

| Task                                  | Hours | Status |
| ------------------------------------- | ----- | ------ |
| Create GET /api/savings-mode endpoint | 1     | ⬜     |
| Create PUT /api/savings-mode endpoint | 2     | ⬜     |
| Implement savings mode logic          | 2     | ⬜     |
| Calculate savings target (20% income) | 1     | ⬜     |
| Create SavingsModeAlert component     | 2     | ⬜     |
| Create savings mode toggle UI         | 2     | ⬜     |
| Implement auto-activation check       | 2     | ⬜     |
| Add non-essential spending warnings   | 2     | ⬜     |
| Create savings mode settings page     | 2     | ⬜     |

**Deliverables**:

- ✅ Savings mode functionality
- ✅ Non-essential warnings

---

## 6. Week 5: Testing & Polish

**Objective**: Testing, bug fixes, dan deployment preparation

### Day 21-22: User Profile & Settings

| Task                                  | Hours | Status |
| ------------------------------------- | ----- | ------ |
| Create profile API endpoints          | 2     | ⬜     |
| Create change password endpoint       | 2     | ⬜     |
| Create profile page UI                | 3     | ⬜     |
| Implement profile edit form           | 2     | ⬜     |
| Implement change password form        | 2     | ⬜     |
| Add monthly income setting            | 1     | ⬜     |
| Add savings target percentage setting | 1     | ⬜     |

**Deliverables**:

- ✅ User profile management
- ✅ Settings page

### Day 23-24: Unit & Integration Testing

| Task                               | Hours | Status |
| ---------------------------------- | ----- | ------ |
| Setup Jest + React Testing Library | 1     | ⬜     |
| Write validation schema tests      | 2     | ⬜     |
| Write utility function tests       | 2     | ⬜     |
| Write custom hook tests            | 3     | ⬜     |
| Write API endpoint tests           | 4     | ⬜     |
| Write component tests              | 3     | ⬜     |
| Achieve 70%+ coverage              | 1     | ⬜     |

**Deliverables**:

- ✅ 70%+ test coverage
- ✅ All critical paths tested

### Day 25: E2E Testing

| Task                         | Hours | Status |
| ---------------------------- | ----- | ------ |
| Setup Playwright             | 1     | ⬜     |
| Write auth flow tests        | 2     | ⬜     |
| Write transaction flow tests | 2     | ⬜     |
| Write budget flow tests      | 2     | ⬜     |
| Write analytics tests        | 1     | ⬜     |

**Deliverables**:

- ✅ E2E tests for critical flows

---

## 7. Week 6 (Final): Deployment & Launch

**Objective**: Deploy aplikasi dan final polish

### Day 26-27: Bug Fixes & Polish

| Task                            | Hours | Status |
| ------------------------------- | ----- | ------ |
| Fix critical bugs dari testing  | 4     | ⬜     |
| UI polish dan consistency check | 3     | ⬜     |
| Mobile responsiveness fixes     | 2     | ⬜     |
| Performance optimization        | 2     | ⬜     |
| Accessibility improvements      | 2     | ⬜     |
| Loading states review           | 1     | ⬜     |
| Error handling review           | 2     | ⬜     |

**Deliverables**:

- ✅ Bug-free application
- ✅ Polished UI

### Day 28: Deployment Setup

| Task                            | Hours | Status |
| ------------------------------- | ----- | ------ |
| Setup PlanetScale database      | 1     | ⬜     |
| Configure Vercel project        | 1     | ⬜     |
| Setup environment variables     | 1     | ⬜     |
| Deploy schema ke PlanetScale    | 1     | ⬜     |
| Setup CI/CD pipeline            | 2     | ⬜     |
| Configure Sentry error tracking | 1     | ⬜     |
| Setup staging environment       | 1     | ⬜     |

**Deliverables**:

- ✅ Staging environment running
- ✅ CI/CD configured

### Day 29: Staging Testing

| Task                        | Hours | Status |
| --------------------------- | ----- | ------ |
| QA testing di staging       | 4     | ⬜     |
| Fix staging-specific issues | 2     | ⬜     |
| Performance testing         | 1     | ⬜     |
| Security review             | 1     | ⬜     |

**Deliverables**:

- ✅ Staging environment tested

### Day 30: Production Launch

| Task                         | Hours | Status |
| ---------------------------- | ----- | ------ |
| Final code review            | 1     | ⬜     |
| Deploy ke production         | 1     | ⬜     |
| Verify production deployment | 1     | ⬜     |
| Monitor error rates          | 1     | ⬜     |
| Create launch documentation  | 2     | ⬜     |
| Team briefing                | 1     | ⬜     |
| Celebrate! 🎉                | ∞     | ⬜     |

**Deliverables**:

- ✅ Production application live
- ✅ Documentation complete

---

## 8. Risk Management

### Identified Risks

| Risk                    | Impact   | Probability | Mitigation                             |
| ----------------------- | -------- | ----------- | -------------------------------------- |
| Database schema changes | High     | Medium      | Design thoroughly upfront              |
| Auth security issues    | Critical | Low         | Use proven libraries (bcrypt, JWT)     |
| Performance issues      | Medium   | Medium      | Implement pagination, optimize queries |
| Timeline slip           | Medium   | Medium      | Buffer time in Week 4-5                |
| Scope creep             | High     | High        | Strict MVP focus                       |

### Contingency Plans

1. **If behind schedule**:
   - Cut non-essential features
   - Simplify analytics dashboard
   - Defer savings mode to v1.1

2. **If critical bug found**:
   - Use Day 26-27 buffer for fixes
   - Delay launch by 1-2 days if needed

---

## 9. Milestones Summary

| Milestone                     | Target Date | Status |
| ----------------------------- | ----------- | ------ |
| M1: Project Setup Complete    | End Week 1  | ⬜     |
| M2: Auth & Layout Complete    | End Day 9   | ⬜     |
| M3: Transaction CRUD Complete | End Week 2  | ⬜     |
| M4: Budget System Complete    | End Day 15  | ⬜     |
| M5: Analytics Complete        | End Day 18  | ⬜     |
| M6: Savings Mode Complete     | End Day 20  | ⬜     |
| M7: All Testing Done          | End Week 5  | ⬜     |
| M8: Production Launch         | Day 30      | ⬜     |

---

## 10. Resource Allocation

### Team Structure (Assumption)

```
┌─────────────────────────┐
│     Project Lead        │
│   (1 person)            │
├─────────────────────────┤
│  Full-stack Developer   │
│   (1-2 persons)         │
├─────────────────────────┤
│    QA / Testing         │
│   (Part-time)           │
└─────────────────────────┘
```

### Daily Work Hours

- Development: 6-7 hours/day
- Meetings/Review: 1 hour/day
- Buffer/Research: 1 hour/day

---

_Dokumen ini adalah bagian dari dokumentasi QashFin Project._
