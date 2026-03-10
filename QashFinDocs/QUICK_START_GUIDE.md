# 🚀 Quick Start Guide - QashFin

**Version**: 1.0  
**Date**: 10 Maret 2026  
**Status**: Ready

---

## Prerequisites

Pastikan sistem Anda memiliki:

- **Node.js** >= 18.x ([Download](https://nodejs.org))
- **npm** >= 9.x (included with Node.js)
- **MySQL** >= 8.x ([Download](https://dev.mysql.com/downloads/))
- **Git** ([Download](https://git-scm.com/))
- **VS Code** (Recommended) ([Download](https://code.visualstudio.com/))

---

## 1. Clone Repository

```bash
# Clone dari GitHub
git clone https://github.com/your-org/qashfin.git

# Masuk ke direktori
cd qashfin
```

---

## 2. Install Dependencies

```bash
# Install semua dependencies
npm install
```

Dependencies utama yang akan terinstall:

| Package        | Purpose            |
| -------------- | ------------------ |
| next           | React framework    |
| @prisma/client | Database ORM       |
| bcryptjs       | Password hashing   |
| jsonwebtoken   | JWT authentication |
| zod            | Validation         |
| recharts       | Charts             |
| lucide-react   | Icons              |

---

## 3. Setup Database

### 3.1 Buat Database MySQL

```bash
# Login ke MySQL
mysql -u root -p

# Di MySQL prompt:
CREATE DATABASE qashfin;
EXIT;
```

### 3.2 Jalankan SQL Schema

File schema lengkap ada di `QashFinDocs/sql/database.sql`:

```bash
# Import database schema
mysql -u root -p qashfin < QashFinDocs/sql/database.sql
```

Atau via MySQL CLI:

```sql
-- Di MySQL prompt:
USE qashfin;
SOURCE C:/path/to/QashFinDocs/sql/database.sql;
```

Schema ini akan membuat:

- ✅ 5 tabel utama (users, categories, transactions, budgets, savings_modes)
- ✅ 13 kategori default (8 pengeluaran, 5 pemasukan)
- ✅ 3 stored procedures untuk analytics
- ✅ 4 triggers untuk update otomatis
- ✅ 3 views untuk reporting

---

## 4. Konfigurasi Environment

### 4.1 Buat File .env

```bash
# Copy template
cp .env.example .env.local
```

### 4.2 Edit .env.local

```bash
# Database
DATABASE_URL="mysql://root:YOUR_PASSWORD@localhost:3306/qashfin"

# Authentication
JWT_SECRET="your-super-secret-jwt-key-minimum-32-characters"
JWT_EXPIRES_IN="7d"

# Application
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_API_URL="http://localhost:3000/api"
```

> ⚠️ **Penting**: Ganti `YOUR_PASSWORD` dengan password MySQL Anda.

---

## 5. Setup Prisma

### 5.1 Generate Prisma Client

```bash
# Pull schema dari database ke Prisma
npx prisma db pull

# Generate Prisma client
npx prisma generate
```

### 5.2 Verify Prisma Schema

File `prisma/schema.prisma` seharusnya berisi:

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "mysql"
  url      = env("DATABASE_URL")
}

model User {
  id            String         @id @default(cuid())
  name          String         @db.VarChar(100)
  email         String         @unique @db.VarChar(255)
  password      String         @db.VarChar(255)
  monthlyIncome Decimal?       @db.Decimal(15,2)
  savingsTarget Int            @default(20)
  createdAt     DateTime       @default(now())
  updatedAt     DateTime       @updatedAt
  transactions  Transaction[]
  budgets       Budget[]
  savingsMode   SavingsMode?
}

// ... models lainnya
```

---

## 6. Run Development Server

```bash
# Start development server
npm run dev
```

Aplikasi akan berjalan di: **http://localhost:3000**

---

## 7. Project Structure

```
qashfin/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (auth)/             # Auth routes (login, register)
│   │   ├── (main)/             # Protected routes
│   │   │   ├── dashboard/
│   │   │   ├── transactions/
│   │   │   ├── budgets/
│   │   │   └── analytics/
│   │   ├── api/                # API routes
│   │   │   ├── auth/
│   │   │   ├── transactions/
│   │   │   ├── budgets/
│   │   │   └── analytics/
│   │   └── layout.tsx
│   │
│   ├── components/             # Shared components
│   │   ├── ui/                 # ShadCN UI primitives
│   │   ├── common/             # Common components
│   │   └── layouts/            # Layout components
│   │
│   ├── features/               # Feature modules
│   │   ├── auth/
│   │   ├── transaction/
│   │   ├── budget/
│   │   └── analytics/
│   │
│   ├── lib/                    # Utilities
│   │   ├── prisma.ts
│   │   ├── auth.ts
│   │   ├── validation.ts
│   │   └── format.ts
│   │
│   └── providers/              # React providers
│       └── AuthProvider.tsx
│
├── prisma/                     # Prisma schema
│   └── schema.prisma
│
├── public/                     # Static assets
│
├── QashFinDocs/               # Documentation
│   ├── sql/
│   │   └── database.sql       # Database schema
│   ├── INDEX.md
│   ├── PRD.md
│   └── ...
│
└── package.json
```

---

## 8. Available Scripts

| Command                 | Description              |
| ----------------------- | ------------------------ |
| `npm run dev`           | Start development server |
| `npm run build`         | Build for production     |
| `npm run start`         | Start production server  |
| `npm run lint`          | Run ESLint               |
| `npm run type-check`    | Check TypeScript types   |
| `npm run test`          | Run tests                |
| `npm run test:coverage` | Run tests with coverage  |
| `npm run prisma:studio` | Open Prisma Studio       |

---

## 9. VS Code Extensions (Recommended)

Install extensions berikut untuk pengalaman development terbaik:

```json
{
  "recommendations": [
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "prisma.prisma",
    "bradlc.vscode-tailwindcss",
    "formulahendry.auto-rename-tag",
    "christian-kohler.path-intellisense"
  ]
}
```

---

## 10. First Steps

### 10.1 Registrasi User Pertama

1. Buka **http://localhost:3000/register**
2. Isi form:
   - Nama: `Test User`
   - Email: `test@example.com`
   - Password: `password123`
3. Submit form

### 10.2 Tambah Transaksi Pertama

1. Login dan masuk ke Dashboard
2. Klik **"Tambah Transaksi"**
3. Pilih tipe: **Pengeluaran**
4. Masukkan nominal: **50000**
5. Pilih kategori: **Makanan**
6. Klik **Simpan**

### 10.3 Set Budget

1. Navigasi ke **Anggaran**
2. Klik **"Tambah Anggaran"**
3. Pilih kategori: **Makanan**
4. Set limit: **500000**
5. Klik **Simpan**

---

## 11. Troubleshooting

### Database Connection Failed

```bash
# Check MySQL running
sudo systemctl status mysql    # Linux
brew services list             # macOS
net start MySQL                # Windows

# Test connection
mysql -u root -p -e "SELECT 1"
```

### Prisma Error

```bash
# Reset Prisma
rm -rf node_modules/.prisma
npx prisma generate
```

### Port Already in Use

```bash
# Kill process on port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/macOS:
lsof -i :3000
kill -9 <PID>
```

### Clear Next.js Cache

```bash
# Remove .next folder
rm -rf .next
npm run dev
```

---

## 12. API Testing (Optional)

### Via cURL

```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@email.com","password":"password123"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@email.com","password":"password123"}'
```

### Via Prisma Studio

```bash
# Open database GUI
npx prisma studio
```

Browser akan terbuka di **http://localhost:5555** untuk melihat dan mengedit data langsung.

---

## 13. Key Documentation

| Document                                     | Description            |
| -------------------------------------------- | ---------------------- |
| [INDEX.md](INDEX.md)                         | Daftar isi dokumentasi |
| [PRD.md](PRD.md)                             | Product requirements   |
| [ARCHITECTURE.md](ARCHITECTURE.md)           | System architecture    |
| [API_SPECIFICATION.md](API_SPECIFICATION.md) | API documentation      |
| [ERD.md](ERD.md)                             | Database design        |
| [sql/database.sql](sql/database.sql)         | Database schema        |

---

## 14. Next Steps

Setelah setup selesai, Anda bisa:

1. 📖 Baca [ARCHITECTURE.md](ARCHITECTURE.md) untuk memahami struktur aplikasi
2. 🎨 Lihat [UI_UX_GUIDELINES.md](UI_UX_GUIDELINES.md) untuk design system
3. 🔌 Pelajari [API_SPECIFICATION.md](API_SPECIFICATION.md) untuk endpoints
4. 📅 Ikuti [TIMELINE.md](TIMELINE.md) untuk development roadmap

---

## Need Help?

- 📧 Email: devteam@qashfin.com
- 📱 Slack: #qashfin-dev
- 📝 Issues: github.com/your-org/qashfin/issues

---

_Happy Coding! 🎉_

_Dokumen ini adalah bagian dari dokumentasi QashFin Project._
