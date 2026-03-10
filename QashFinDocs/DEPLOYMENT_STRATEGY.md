# 🚀 Deployment Strategy - QashFin

**Version**: 1.0  
**Date**: 10 Maret 2026  
**Status**: Planning

---

## 1. Deployment Overview

### Environment Matrix

| Environment | Purpose           | URL                 | Branch     |
| ----------- | ----------------- | ------------------- | ---------- |
| Development | Local development | localhost:3000      | feature/\* |
| Staging     | QA & Testing      | staging.qashfin.com | develop    |
| Production  | Live users        | app.qashfin.com     | main       |

### Infrastructure Stack

```
┌─────────────────────────────────────────────────────┐
│                    CLOUDFLARE                       │
│                   (CDN + WAF)                       │
└─────────────────────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────┐
│                     VERCEL                          │
│              (Next.js Hosting)                      │
│   ┌─────────────┐  ┌─────────────┐                 │
│   │   Edge      │  │  Serverless │                 │
│   │  Functions  │  │   Functions │                 │
│   └─────────────┘  └─────────────┘                 │
└─────────────────────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────┐
│                  PLANETSCALE                        │
│              (MySQL Database)                       │
│   ┌─────────────┐  ┌─────────────┐                 │
│   │   Primary   │  │   Replica   │                 │
│   │   (Write)   │  │   (Read)    │                 │
│   └─────────────┘  └─────────────┘                 │
└─────────────────────────────────────────────────────┘
```

---

## 2. Development Environment

### 2.1 Local Setup Requirements

```
Node.js      >= 18.x
npm          >= 9.x
MySQL        >= 8.x
Git          latest
```

### 2.2 Environment Variables

```bash
# .env.local

# Database
DATABASE_URL="mysql://root:password@localhost:3306/qashfin"

# Authentication
JWT_SECRET="your-development-jwt-secret"
JWT_EXPIRES_IN="7d"

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_API_URL="http://localhost:3000/api"
```

### 2.3 Development Commands

```bash
# Install dependencies
npm install

# Setup database
npx prisma migrate dev

# Seed initial data
npx prisma db seed

# Start development server
npm run dev
```

---

## 3. Staging Environment

### 3.1 Staging Configuration

```bash
# .env.staging

# Database (PlanetScale - staging branch)
DATABASE_URL="mysql://xxxx:xxxx@us-east.connect.psdb.cloud/qashfin-staging?sslaccept=strict"

# Authentication
JWT_SECRET="${STAGING_JWT_SECRET}"
JWT_EXPIRES_IN="7d"

# App
NEXT_PUBLIC_APP_URL="https://staging.qashfin.com"
NEXT_PUBLIC_API_URL="https://staging.qashfin.com/api"
```

### 3.2 Staging Deployment Flow

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│    Push to   │────▶│   GitHub     │────▶│   Vercel     │
│   develop    │     │   Actions    │     │  Preview     │
└──────────────┘     └──────────────┘     └──────────────┘
                            │
                            ▼
                     ┌──────────────┐
                     │  Run Tests   │
                     │  (CI/CD)     │
                     └──────────────┘
                            │
                            ▼
                     ┌──────────────┐
                     │   Deploy     │
                     │  Staging     │
                     └──────────────┘
```

---

## 4. Production Environment

### 4.1 Production Configuration

```bash
# Production environment variables (Vercel)

# Database (PlanetScale - main branch)
DATABASE_URL="mysql://xxxx:xxxx@us-east.connect.psdb.cloud/qashfin?sslaccept=strict"

# Authentication
JWT_SECRET="${PRODUCTION_JWT_SECRET}"
JWT_EXPIRES_IN="7d"

# App
NEXT_PUBLIC_APP_URL="https://app.qashfin.com"
NEXT_PUBLIC_API_URL="https://app.qashfin.com/api"

# Monitoring
SENTRY_DSN="${SENTRY_DSN}"
```

### 4.2 Production Deployment Flow

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│    Open PR   │────▶│    Code      │────▶│   Merge to   │
│   to main    │     │   Review     │     │    main      │
└──────────────┘     └──────────────┘     └──────────────┘
                                                 │
                                                 ▼
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   Monitor    │◀────│   Deploy     │◀────│  Run Tests   │
│  & Verify    │     │  Production  │     │  & Build     │
└──────────────┘     └──────────────┘     └──────────────┘
```

---

## 5. Database Strategy

### 5.1 PlanetScale Branching

```
┌────────────────────────────────────────────────┐
│              PlanetScale Database              │
├────────────────────────────────────────────────┤
│                                                │
│   main (production)                            │
│       │                                        │
│       ├── develop (staging)                    │
│       │       │                                │
│       │       └── feature/user-auth            │
│       │                                        │
│       └── feature/budget-alerts                │
│                                                │
└────────────────────────────────────────────────┘
```

### 5.2 Migration Strategy

```mermaid
flowchart LR
    A[Create Migration] --> B[Test Locally]
    B --> C[Push to Branch]
    C --> D[Deploy Schema Change]
    D --> E[Create Deploy Request]
    E --> F[Review & Merge]
```

### 5.3 Migration Commands

```bash
# Create new migration (development)
npx prisma migrate dev --name add_savings_mode

# Generate migration for production (don't execute)
npx prisma migrate diff \
  --from-schema-datamodel prisma/schema.prisma \
  --to-url $DATABASE_URL \
  --script > migrations/add_savings_mode.sql

# Apply to PlanetScale branch
pscale branch create qashfin add_savings_mode
pscale shell qashfin add_savings_mode < migrations/add_savings_mode.sql
```

---

## 6. Vercel Configuration

### 6.1 vercel.json

```json
{
  "framework": "nextjs",
  "buildCommand": "prisma generate && next build",
  "devCommand": "next dev",
  "installCommand": "npm install",
  "regions": ["sin1"],
  "headers": [
    {
      "source": "/api/(.*)",
      "headers": [
        { "key": "Access-Control-Allow-Origin", "value": "*" },
        {
          "key": "Access-Control-Allow-Methods",
          "value": "GET,POST,PUT,DELETE,OPTIONS"
        },
        {
          "key": "Access-Control-Allow-Headers",
          "value": "Content-Type, Authorization"
        }
      ]
    }
  ],
  "redirects": [
    {
      "source": "/",
      "destination": "/dashboard",
      "permanent": false,
      "has": [
        {
          "type": "cookie",
          "key": "auth_token"
        }
      ]
    }
  ]
}
```

### 6.2 Environment Setup

```bash
# Set production secrets
vercel env add JWT_SECRET production
vercel env add DATABASE_URL production
vercel env add SENTRY_DSN production

# Set staging secrets
vercel env add JWT_SECRET preview
vercel env add DATABASE_URL preview
```

---

## 7. CI/CD Pipeline

### 7.1 GitHub Actions - CI

```yaml
# .github/workflows/ci.yml

name: CI

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main, develop]

jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: "18"
          cache: "npm"
      - run: npm ci
      - run: npm run lint
      - run: npm run type-check

  test:
    runs-on: ubuntu-latest
    needs: lint
    services:
      mysql:
        image: mysql:8.0
        env:
          MYSQL_ROOT_PASSWORD: test
          MYSQL_DATABASE: qashfin_test
        ports:
          - 3306:3306
        options: >-
          --health-cmd="mysqladmin ping"
          --health-interval=10s
          --health-timeout=5s
          --health-retries=3
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npx prisma migrate deploy
        env:
          DATABASE_URL: mysql://root:test@localhost:3306/qashfin_test
      - run: npm run test:coverage

  build:
    runs-on: ubuntu-latest
    needs: test
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npm run build
```

### 7.2 GitHub Actions - Deploy to Staging

```yaml
# .github/workflows/deploy-staging.yml

name: Deploy to Staging

on:
  push:
    branches: [develop]

jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: staging
    steps:
      - uses: actions/checkout@v3

      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          scope: ${{ secrets.VERCEL_ORG_ID }}

      - name: Run Database Migrations
        run: |
          npx prisma migrate deploy
        env:
          DATABASE_URL: ${{ secrets.STAGING_DATABASE_URL }}

      - name: Notify Slack
        uses: slackapi/slack-github-action@v1.24.0
        with:
          payload: |
            {
              "text": "✅ Staging deployment successful for ${{ github.sha }}"
            }
        env:
          SLACK_WEBHOOK_URL: ${{ secrets.SLACK_WEBHOOK_URL }}
```

### 7.3 GitHub Actions - Deploy to Production

```yaml
# .github/workflows/deploy-production.yml

name: Deploy to Production

on:
  push:
    branches: [main]
  workflow_dispatch:

jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: production
    steps:
      - uses: actions/checkout@v3

      - name: Run E2E Tests
        run: |
          npm ci
          npx playwright install --with-deps
          npm run test:e2e
        env:
          DATABASE_URL: ${{ secrets.STAGING_DATABASE_URL }}

      - name: Deploy to Vercel Production
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: "--prod"
          scope: ${{ secrets.VERCEL_ORG_ID }}

      - name: Create Deploy Request (PlanetScale)
        run: |
          pscale deploy-request create qashfin develop --org qashfin-org
        env:
          PLANETSCALE_SERVICE_TOKEN: ${{ secrets.PLANETSCALE_TOKEN }}

      - name: Create Sentry Release
        uses: getsentry/action-release@v1
        env:
          SENTRY_AUTH_TOKEN: ${{ secrets.SENTRY_AUTH_TOKEN }}
          SENTRY_ORG: qashfin
          SENTRY_PROJECT: qashfin-web
        with:
          environment: production
```

---

## 8. Monitoring & Observability

### 8.1 Error Tracking (Sentry)

```typescript
// sentry.client.config.ts

import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 1.0,
  integrations: [
    new Sentry.BrowserTracing({
      tracePropagationTargets: ["app.qashfin.com", /^\/api/],
    }),
  ],
});
```

### 8.2 Performance Monitoring

```typescript
// middleware.ts

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  const start = Date.now();

  response.headers.set("X-Response-Time", `${Date.now() - start}ms`);

  return response;
}
```

### 8.3 Health Check Endpoint

```typescript
// app/api/health/route.ts

import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    // Check database connection
    await prisma.$queryRaw`SELECT 1`;

    return NextResponse.json({
      status: "healthy",
      timestamp: new Date().toISOString(),
      version: process.env.VERCEL_GIT_COMMIT_SHA || "local",
      database: "connected",
    });
  } catch (error) {
    return NextResponse.json(
      {
        status: "unhealthy",
        timestamp: new Date().toISOString(),
        database: "disconnected",
      },
      { status: 503 },
    );
  }
}
```

---

## 9. Rollback Strategy

### 9.1 Application Rollback

```bash
# List recent deployments
vercel ls

# Rollback to previous deployment
vercel rollback [deployment-url]

# Or promote specific deployment
vercel promote [deployment-url] --prod
```

### 9.2 Database Rollback

```bash
# Create backup before migration
pscale backup create qashfin main --org qashfin-org

# If rollback needed, restore from backup
pscale backup restore qashfin [backup-id] --org qashfin-org
```

---

## 10. Security Checklist

### Pre-Deployment

- [ ] All secrets are in environment variables
- [ ] No hardcoded credentials in code
- [ ] HTTPS enforced
- [ ] CORS configured properly
- [ ] Rate limiting enabled
- [ ] Input validation on all endpoints
- [ ] SQL injection prevention (Prisma)
- [ ] XSS prevention (React escaping)
- [ ] CSRF protection enabled
- [ ] Security headers configured

### Post-Deployment

- [ ] SSL certificate valid
- [ ] Health check passing
- [ ] Error tracking active
- [ ] Logs monitoring active
- [ ] Backup verified
- [ ] Performance metrics baseline

---

## 11. Deployment Checklist

### Staging Deployment

```
□ All tests passing
□ Code review approved
□ Merge to develop
□ Verify staging deployment
□ QA sign-off
```

### Production Deployment

```
□ Staging tested thoroughly
□ Create PR to main
□ Get approval from team lead
□ Merge to main
□ Monitor deployment
□ Verify health check
□ Check error rates
□ Verify analytics
□ Update status page
```

---

_Dokumen ini adalah bagian dari dokumentasi QashFin Project._
