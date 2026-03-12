# 💰 QashFin - Personal Finance Manager

**QashFin** adalah aplikasi manajemen keuangan pribadi berbasis web yang dirancang untuk membantu pengguna mengelola keuangan mereka secara efektif. Aplikasi ini menyediakan fitur pencatatan real-time, deteksi overbudget, Mode Hemat otomatis, dan peringatan dini untuk menjaga kesehatan finansial.

![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19.2.3-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)
![Prisma](https://img.shields.io/badge/Prisma-6.19-2D3748?style=flat-square&logo=prisma)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-06B6D4?style=flat-square&logo=tailwindcss)

---

## ✨ Fitur Utama

### 📊 Dashboard
- Ringkasan saldo, pemasukan, dan pengeluaran
- Grafik tren keuangan
- Status budget per kategori
- Quick actions untuk transaksi

### 💳 Manajemen Transaksi
- Catat pemasukan & pengeluaran
- Kategorisasi otomatis
- Filter berdasarkan tanggal, kategori, tipe
- Tandai transaksi non-esensial

### 📈 Budget & Anggaran
- Set budget per kategori
- Monitoring penggunaan budget real-time
- Alert otomatis saat mendekati/melebihi batas (80%/100%)
- Visual progress bar

### 🎯 Target Keuangan (Financial Goals)
- Buat target tabungan dengan deadline
- Progress tracking dengan persentase
- Kontribusi dana ke target
- Notifikasi saat target tercapai

### 🔄 Transaksi Rutin (Recurring)
- Atur transaksi berulang (harian/mingguan/bulanan/tahunan)
- Otomatis buat transaksi sesuai jadwal
- Kelola subscription & tagihan tetap

### 💡 Mode Hemat (Savings Mode)
- Aktivasi otomatis saat kondisi keuangan kritis
- Manual override tersedia
- Rekomendasi penghematan
- Tracking progress keluar dari mode hemat

### 📊 Analitik & Laporan
- Grafik pie chart pengeluaran per kategori
- Bar chart perbandingan bulanan
- Line chart tren keuangan
- Export laporan ke PDF/CSV

### 🔔 Notifikasi
- Peringatan budget warning/exceeded
- Reminder transaksi rutin
- Progress & completion target
- Pengingat mode hemat

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Framework** | Next.js 16.1.6 (App Router) |
| **Frontend** | React 19.2.3, TypeScript 5 |
| **Styling** | TailwindCSS 4, shadcn/ui |
| **Database** | MySQL + Prisma ORM 6.19 |
| **Auth** | JWT (Access + Refresh Token) |
| **Charts** | Recharts |
| **Forms** | React Hook Form + Zod |
| **Icons** | Lucide React |

---

## 📁 Struktur Proyek

```
src/
├── app/
│   ├── (auth)/              # Auth pages (login, register)
│   ├── (dashboard)/         # Dashboard pages
│   │   └── dashboard/
│   │       ├── analytics/   # Analitik & grafik
│   │       ├── budgets/     # Manajemen budget
│   │       ├── goals/       # Target keuangan
│   │       ├── notifications/ # Notifikasi
│   │       ├── profile/     # Profil user
│   │       ├── recurring/   # Transaksi rutin
│   │       ├── reports/     # Laporan keuangan
│   │       ├── savings-mode/ # Mode hemat
│   │       └── transactions/ # Transaksi
│   ├── api/                 # API Routes
│   │   ├── auth/            # Login, register, refresh
│   │   ├── analytics/       # Data analitik
│   │   ├── budgets/         # CRUD budget
│   │   ├── categories/      # Kategori transaksi
│   │   ├── export/          # Export PDF/CSV
│   │   ├── goals/           # Target keuangan
│   │   ├── notifications/   # Notifikasi
│   │   ├── profile/         # Update profil
│   │   ├── recurring/       # Transaksi rutin
│   │   ├── reports/         # Generate laporan
│   │   ├── savings-mode/    # Mode hemat
│   │   └── transactions/    # CRUD transaksi
│   └── page.tsx             # Landing page
├── components/
│   └── ui/                  # shadcn/ui components
├── contexts/
│   └── auth-context.tsx     # Auth state management
├── lib/
│   ├── auth-middleware.ts   # JWT middleware
│   ├── prisma.ts            # Prisma client
│   └── utils.ts             # Utility functions
└── hooks/                   # Custom React hooks
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- MySQL 8.0+
- npm/yarn/pnpm

### Installation

1. **Clone repository**
   ```bash
   git clone https://github.com/yourusername/qashfin.git
   cd qashfin
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env`:
   ```env
   DATABASE_URL="mysql://user:password@localhost:3306/qashfin"
   JWT_SECRET="your-super-secret-jwt-key"
   JWT_REFRESH_SECRET="your-refresh-secret-key"
   ```

4. **Setup database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Seed kategori default (opsional)**
   ```bash
   npx prisma db seed
   ```

6. **Run development server**
   ```bash
   npm run dev
   ```

7. **Open browser**
   ```
   http://localhost:3000
   ```

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run format` | Format code with Prettier |

---

## 🗄️ Database Schema

### Models

| Model | Description |
|-------|-------------|
| **User** | Data pengguna (email, password, income target) |
| **Category** | Kategori transaksi (income/expense) |
| **Transaction** | Catatan pemasukan/pengeluaran |
| **Budget** | Anggaran per kategori per bulan |
| **SavingsMode** | Status mode hemat pengguna |
| **RecurringTransaction** | Template transaksi berulang |
| **FinancialGoal** | Target tabungan pengguna |
| **Notification** | Notifikasi sistem |
| **Session** | Sesi login (refresh token) |

---

## 🎨 UI/UX

- **Primary Color**: Sky Blue (`#0ea5e9`)
- **Design System**: shadcn/ui
- **Responsive**: Mobile-first approach
- **Dark Mode**: Supported via next-themes
- **Language**: Bahasa Indonesia

---

## 🔐 Authentication

QashFin menggunakan JWT dengan strategi dual-token:

- **Access Token**: Short-lived (15 menit)
- **Refresh Token**: Long-lived (7 hari), stored in httpOnly cookie

### Protected Routes
Semua route di `/dashboard/*` memerlukan autentikasi.

---

## 📱 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Registrasi user baru |
| POST | `/api/auth/login` | Login user |
| POST | `/api/auth/refresh` | Refresh access token |
| POST | `/api/auth/logout` | Logout user |

### Transactions
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/transactions` | Get all transactions |
| POST | `/api/transactions` | Create transaction |
| GET | `/api/transactions/:id` | Get single transaction |
| PATCH | `/api/transactions/:id` | Update transaction |
| DELETE | `/api/transactions/:id` | Delete transaction |

### Budgets
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/budgets` | Get all budgets |
| POST | `/api/budgets` | Create/update budget |
| DELETE | `/api/budgets/:id` | Delete budget |

### Goals
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/goals` | Get all goals |
| POST | `/api/goals` | Create goal |
| PATCH | `/api/goals/:id` | Update goal |
| DELETE | `/api/goals/:id` | Delete goal |
| POST | `/api/goals/:id/contribute` | Add contribution |

---

## 🤝 Contributing

Contributions are welcome! Please read our contributing guidelines first.

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**QashFin Team**

---

<p align="center">
  Made with ❤️ using Next.js & React
</p>
