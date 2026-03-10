# 📋 Project Overview - QashFin

**Version**: 1.0  
**Date**: 10 Maret 2026  
**Status**: Planning

---

## 1. Executive Summary

**QashFin** adalah aplikasi manajemen keuangan pribadi berbasis web yang dirancang sebagai **painkiller**, bukan sekadar pencatat keuangan biasa. Aplikasi ini hadir untuk menyelesaikan masalah nyata yang dihadapi banyak orang dalam mengelola keuangan pribadi mereka.

### Mengapa QashFin?

Banyak aplikasi pencatat keuangan yang ada di pasaran hanya berfungsi sebagai "jurnal" pasif tanpa memberikan insight atau peringatan proaktif. QashFin berbeda karena:

- 📝 **Pencatatan Real-Time + Saldo Otomatis**: Setiap transaksi langsung memperbarui saldo
- ⚠️ **Deteksi Overbudget**: Sistem mendeteksi ketika pengeluaran melebihi batas yang ditetapkan
- 🛡️ **Mode Hemat Otomatis (Nudging Behavioral)**: Fitur yang secara otomatis aktif untuk membantu user mengontrol pengeluaran
- 🔔 **Peringatan Dini**: Notifikasi proaktif sebelum kondisi keuangan menjadi kritis

---

## 2. Problem Statement

### Pain Points yang Diselesaikan

1. **Tidak Tahu Kemana Uang Pergi**
   - Banyak orang tidak memiliki gambaran jelas tentang alokasi pengeluaran mereka
   - Transaksi kecil sering terlupakan namun akumulasinya signifikan

2. **Pengeluaran Impulsif**
   - Keputusan pembelian tanpa pertimbangan matang
   - Tidak ada mekanisme kontrol atau "rem" saat berbelanja

3. **Sulit Menabung**
   - Tidak ada sistem yang membantu mengalokasikan dana untuk tabungan
   - Sisa uang di akhir bulan sering tidak tersisa

4. **Budget Tidak Termonitor**
   - Sulit melacak apakah pengeluaran masih dalam batas aman
   - Tidak ada peringatan ketika mendekati atau melewati batas budget

---

## 3. Vision & Mission

### Vision

Menjadi partner digital yang membantu setiap individu mencapai kebebasan finansial melalui pengelolaan keuangan yang cerdas dan sehat.

### Mission

- Menyediakan tools pencatatan keuangan yang simpel namun powerful
- Memberikan insight real-time tentang kondisi keuangan
- Membantu pembentukan kebiasaan keuangan yang positif
- Mencegah masalah keuangan sebelum terjadi

---

## 4. Target Users

### Primary Users

| Persona                | Karakteristik                                            | Kebutuhan Utama                            |
| ---------------------- | -------------------------------------------------------- | ------------------------------------------ |
| **Fresh Graduate**     | 22-26 tahun, baru bekerja, belum terbiasa mengelola gaji | Belajar budgeting, tracking pengeluaran    |
| **Young Professional** | 25-35 tahun, gaji menengah, goals keuangan               | Mencapai target tabungan, kontrol spending |
| **Freelancer**         | Income tidak tetap, perlu planning matang                | Mengelola cash flow yang fluktuatif        |

### User Characteristics

- Familiar dengan teknologi dan smartphone
- Memiliki keinginan untuk memperbaiki kondisi keuangan
- Mencari solusi praktis yang tidak kompleks
- Butuh reminder dan motivasi eksternal

---

## 5. Solution Overview

### Core Features

```
┌─────────────────────────────────────────────────────────────┐
│                       QashFin                               │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  📊 DASHBOARD                                               │
│  ├── Saldo Real-Time                                        │
│  ├── Ringkasan Pemasukan/Pengeluaran                        │
│  ├── Status Budget                                          │
│  └── Quick Actions                                          │
│                                                             │
│  💳 TRANSAKSI                                               │
│  ├── Pencatatan Income                                      │
│  ├── Pencatatan Expense                                     │
│  ├── Kategori & Tags                                        │
│  └── History & Filter                                       │
│                                                             │
│  💰 BUDGET                                                  │
│  ├── Setting Budget per Kategori                            │
│  ├── Budget Monitoring                                      │
│  ├── Alert Ketika Overbudget                                │
│  └── Rekomendasi Alokasi                                    │
│                                                             │
│  🛡️ MODE HEMAT                                              │
│  ├── Auto-Activation                                        │
│  ├── Spending Restrictions                                  │
│  ├── Priority Categories                                    │
│  └── Recovery Tracking                                      │
│                                                             │
│  📈 ANALYTICS                                               │
│  ├── Grafik Pengeluaran                                     │
│  ├── Trend Analysis                                         │
│  ├── Category Breakdown                                     │
│  └── Monthly Report                                         │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 6. Tech Stack

### Frontend

| Technology          | Purpose                                |
| ------------------- | -------------------------------------- |
| **Next.js**         | React framework dengan SSR & routing   |
| **ShadCN UI**       | Component library dengan design modern |
| **Tailwind CSS**    | Utility-first CSS framework            |
| **TypeScript**      | Type-safe JavaScript                   |
| **React Hook Form** | Form management                        |
| **Recharts**        | Data visualization                     |

### Backend

| Technology             | Purpose                         |
| ---------------------- | ------------------------------- |
| **Next.js API Routes** | RESTful API endpoints           |
| **Prisma ORM**         | Database ORM dengan type-safety |
| **MySQL**              | Relational database             |
| **JWT**                | Authentication tokens           |
| **Zod**                | Schema validation               |

### DevOps

| Technology         | Purpose             |
| ------------------ | ------------------- |
| **Git**            | Version control     |
| **Vercel**         | Deployment platform |
| **GitHub Actions** | CI/CD pipeline      |

---

## 7. Project Scope

### ✅ Termasuk dalam Proyek (In Scope)

| Category           | Items                                                         |
| ------------------ | ------------------------------------------------------------- |
| **Core Features**  | CRUD Transaksi (Income & Expense), Perhitungan saldo otomatis |
| **Budget**         | Deteksi pengeluaran berlebihan, Budget limit per kategori     |
| **Smart Features** | Mode Hemat otomatis, Rekap pengeluaran non-prioritas          |
| **Integration**    | REST API Backend, Frontend terhubung ke API                   |
| **Data**           | Penyimpanan MySQL dengan Prisma                               |
| **Documentation**  | Dokumentasi teknis lengkap, Presentasi akhir                  |

### ❌ Tidak Termasuk dalam Proyek (Out of Scope)

| Category                 | Items                               |
| ------------------------ | ----------------------------------- |
| **External Integration** | Integrasi dengan bank atau e-wallet |
| **Advanced Tech**        | Sistem AI / Machine Learning        |
| **Complex Auth**         | OAuth, multi-role admin, SSO        |
| **Infrastructure**       | Database production berskala besar  |
| **Payment**              | Payment gateway integration         |
| **Cloud**                | Deployment cloud tingkat enterprise |

---

## 8. Design Concept

### UI/UX Philosophy

**Tema**: Finance | **Subtema**: Pengelola Keuangan Pribadi

**Design Principles**:

1. **Minimalism** - Tampilan yang bersih tanpa elemen berlebihan
2. **Clean** - Layout terstruktur dengan white space yang tepat
3. **Elegant** - Visual yang sophisticated namun accessible
4. **Modern** - Mengikuti trend desain terkini

### Visual Direction

```
Color Palette:
├── Primary: Deep Blue (#1E3A5F) - Trust, Stability
├── Accent: Fresh Green (#10B981) - Money, Growth
├── Background: Clean White (#FAFAFA)
├── Text: Dark Gray (#1F2937)
└── Alert: Warm Red (#EF4444) - Warning, Attention

Typography:
├── Primary: Inter (Clean, Modern)
├── Numbers: JetBrains Mono (Financial Data)
└── Size Scale: 12px - 48px

Design Style:
├── Rounded corners (8-12px)
├── Subtle shadows
├── Glassmorphism accents (optional)
└── Smooth transitions
```

---

## 9. Success Metrics

### Key Performance Indicators (KPIs)

| Metric            | Target  | Description                      |
| ----------------- | ------- | -------------------------------- |
| **User Adoption** | 100%    | Semua fitur core dapat digunakan |
| **Data Accuracy** | 100%    | Perhitungan saldo tanpa error    |
| **Response Time** | < 200ms | API response time                |
| **Bug Rate**      | < 5     | Critical bugs pada release       |
| **Test Coverage** | > 70%   | Unit & integration test coverage |

### Definition of Done

- ✅ Semua fitur dalam scope berfungsi dengan baik
- ✅ Testing completed dengan coverage minimal 70%
- ✅ Dokumentasi lengkap
- ✅ No critical bugs
- ✅ Performance sesuai target
- ✅ Responsive di berbagai device

---

## 10. Risk Assessment

| Risk                 | Impact | Probability | Mitigation                               |
| -------------------- | ------ | ----------- | ---------------------------------------- |
| Technical complexity | High   | Medium      | Proper planning, incremental development |
| Time constraint      | High   | Medium      | Realistic timeline, prioritize MVP       |
| Integration issues   | Medium | Low         | Modular architecture, unit testing       |
| Performance issues   | Medium | Low         | Early performance testing, optimization  |
| Requirement changes  | Medium | Medium      | Agile approach, regular feedback         |

---

## 11. Nilai Tambah QashFin

### Dibandingkan Aplikasi Lain

| Feature    | Aplikasi Biasa        | QashFin                     |
| ---------- | --------------------- | --------------------------- |
| Pencatatan | Manual entry          | Real-time + auto-calculate  |
| Budget     | Static limit          | Dynamic monitoring + alerts |
| Insight    | Historical only       | Predictive + proactive      |
| Behavior   | Passive recording     | Active nudging (Mode Hemat) |
| UX         | Complex, overwhelming | Simple, intuitive           |

### Behavioral Finance Approach

QashFin menggunakan prinsip **Behavioral Finance** untuk membantu user:

1. **Nudging** - Gentle pushes untuk kebiasaan baik
2. **Loss Aversion** - Highlight kerugian dari spending berlebih
3. **Mental Accounting** - Kategori yang jelas untuk setiap pengeluaran
4. **Goal Setting** - Target yang terukur dan achievable

---

## 12. Conclusion

**QashFin** bukan sekadar aplikasi pencatat keuangan, melainkan **asisten keuangan pribadi** yang:

1. **Proaktif** - Tidak menunggu masalah, tapi mencegahnya
2. **Cerdas** - Memberikan insight yang actionable
3. **Simpel** - Mudah digunakan tanpa learning curve tinggi
4. **Efektif** - Membantu mencapai goals keuangan yang nyata

Melalui pendekatan **Design Thinking** dan **Behavioral Finance**, QashFin hadir sebagai solusi holistik untuk membantu individu membangun kebiasaan keuangan yang sehat dan berkelanjutan.

---

_Dokumen ini adalah bagian dari dokumentasi QashFin Project._
