# 🔄 User Flow - QashFin

**Version**: 1.0  
**Date**: 10 Maret 2026  
**Status**: Planning

---

## Overview

Dokumen ini menjelaskan alur pengguna utama dalam aplikasi QashFin. Setiap flow dirancang untuk memberikan pengalaman yang intuitif dan efisien.

---

## 1. Authentication Flow

### 1.1 Registration Flow

**Goal**: User baru mendaftar akun QashFin

```
┌─────────────────────────────────────────────────────────────────┐
│                     REGISTRATION FLOW                           │
└─────────────────────────────────────────────────────────────────┘

START
  │
  ▼
┌─────────────────┐
│  Landing Page   │ ──────► User belum punya akun
│   (/)           │
└────────┬────────┘
         │
         ▼  Klik "Daftar"
┌─────────────────┐
│ Registration    │
│ Page (/register)│
└────────┬────────┘
         │
         ▼  Fill form
┌─────────────────────────────────────┐
│  Form Input:                        │
│  ├── Nama Lengkap *                 │
│  ├── Email *                        │
│  ├── Password * (min 8 char)        │
│  └── Konfirmasi Password *          │
└────────────────┬────────────────────┘
                 │
                 ▼  Submit
         ┌───────────────┐
         │   Validasi    │
         └───────┬───────┘
                 │
      ┌──────────┴──────────┐
      │                     │
      ▼                     ▼
┌──────────┐          ┌──────────┐
│  Failed  │          │ Success  │
│          │          │          │
│ - Error  │          │ - JWT    │
│   toast  │          │ - Store  │
│ - Stay   │          │   user   │
│   form   │          │          │
└──────────┘          └────┬─────┘
                           │
                           ▼  Auto Login
                    ┌─────────────────┐
                    │   Onboarding    │
                    │   (Optional)    │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │    Dashboard    │
                    │  (/dashboard)   │
                    └─────────────────┘
                           END
```

### 1.2 Login Flow

**Goal**: User existing masuk ke akun

```
┌─────────────────────────────────────────────────────────────────┐
│                        LOGIN FLOW                               │
└─────────────────────────────────────────────────────────────────┘

START
  │
  ▼
┌─────────────────┐
│  Landing Page   │
│   (/)           │
└────────┬────────┘
         │
         ▼  Klik "Login"
┌─────────────────┐
│  Login Page     │
│  (/login)       │
└────────┬────────┘
         │
         ▼  Fill credentials
┌─────────────────────────────────────┐
│  Form Input:                        │
│  ├── Email *                        │
│  └── Password *                     │
│                                     │
│  [ ] Remember me                    │
│       Forgot password?              │
└────────────────┬────────────────────┘
                 │
                 ▼  Submit
         ┌───────────────┐
         │   Validate    │
         │   API Call    │
         └───────┬───────┘
                 │
      ┌──────────┴──────────┐
      │                     │
      ▼                     ▼
┌──────────┐          ┌──────────┐
│ Invalid  │          │  Valid   │
│          │          │          │
│ - Error  │          │ - JWT    │
│   "Email │          │   stored │
│   atau   │          │ - User   │
│   password│         │   context│
│   salah" │          │   set    │
└────┬─────┘          └────┬─────┘
     │                     │
     ▼                     ▼
   Stay              ┌─────────────────┐
   Form              │    Dashboard    │
                     │  (/dashboard)   │
                     └─────────────────┘
                           END
```

### 1.3 Logout Flow

**Goal**: User keluar dari akun

```
START → Click Logout → Clear JWT & User Context → Redirect to Landing → END
```

---

## 2. Transaction Flow

### 2.1 Add Income Flow

**Goal**: User mencatat pemasukan

```
┌─────────────────────────────────────────────────────────────────┐
│                      ADD INCOME FLOW                            │
└─────────────────────────────────────────────────────────────────┘

START
  │
  ▼
┌─────────────────┐
│    Dashboard    │
└────────┬────────┘
         │
         ▼  Click "+ Pemasukan" atau FAB
┌─────────────────────────────────────────────────┐
│  Add Income Modal / Page                        │
│                                                 │
│  ┌─────────────────────────────────────┐       │
│  │ Jumlah *                             │       │
│  │ Rp ___________________              │       │
│  └─────────────────────────────────────┘       │
│                                                 │
│  ┌─────────────────────────────────────┐       │
│  │ Kategori *                           │       │
│  │ [Gaji ▼] [Bonus] [Freelance] [...]  │       │
│  └─────────────────────────────────────┘       │
│                                                 │
│  ┌─────────────────────────────────────┐       │
│  │ Tanggal *                            │       │
│  │ [📅 10 Mar 2026]                    │       │
│  └─────────────────────────────────────┘       │
│                                                 │
│  ┌─────────────────────────────────────┐       │
│  │ Deskripsi (Optional)                 │       │
│  │ ____________________________        │       │
│  └─────────────────────────────────────┘       │
│                                                 │
│              [Batal]  [💾 Simpan]              │
└────────────────────────┬────────────────────────┘
                         │
                         ▼  Submit
                 ┌───────────────┐
                 │   Validate    │
                 │   & Save      │
                 └───────┬───────┘
                         │
              ┌──────────┴──────────┐
              │                     │
              ▼                     ▼
        ┌──────────┐          ┌──────────────────┐
        │  Error   │          │     Success      │
        │          │          │                  │
        │ - Show   │          │ - Balance += Rp  │
        │   error  │          │ - Toast success  │
        │   msg    │          │ - Modal close    │
        └──────────┘          │ - Dashboard      │
                              │   refresh        │
                              └──────────────────┘
                                     END
```

### 2.2 Add Expense Flow

**Goal**: User mencatat pengeluaran

```
┌─────────────────────────────────────────────────────────────────┐
│                      ADD EXPENSE FLOW                           │
└─────────────────────────────────────────────────────────────────┘

START
  │
  ▼
┌─────────────────┐
│    Dashboard    │
└────────┬────────┘
         │
         ▼  Click "+ Pengeluaran" atau FAB
┌─────────────────────────────────────────────────┐
│  Add Expense Modal / Page                       │
│                                                 │
│  ┌─────────────────────────────────────┐       │
│  │ Jumlah *                             │       │
│  │ Rp ___________________              │       │
│  └─────────────────────────────────────┘       │
│                                                 │
│  ┌─────────────────────────────────────┐       │
│  │ Kategori *                           │       │
│  │ [🍔 Food] [🚗 Transport] [🛍️ Shop] │       │
│  └─────────────────────────────────────┘       │
│                                                 │
│  ┌─────────────────────────────────────┐       │
│  │ Tanggal *                            │       │
│  │ [📅 10 Mar 2026]                    │       │
│  └─────────────────────────────────────┘       │
│                                                 │
│  ┌─────────────────────────────────────┐       │
│  │ Deskripsi (Optional)                 │       │
│  │ ____________________________        │       │
│  └─────────────────────────────────────┘       │
│                                                 │
│  [ ] Tandai sebagai Non-Essential              │
│                                                 │
│              [Batal]  [💾 Simpan]              │
└────────────────────────┬────────────────────────┘
                         │
                         ▼  Submit & Validate
                 ┌───────────────────────┐
                 │  Check Budget Status  │
                 └───────────┬───────────┘
                             │
              ┌──────────────┼──────────────┐
              │              │              │
              ▼              ▼              ▼
        ┌──────────┐   ┌──────────┐   ┌──────────┐
        │  Normal  │   │ Warning  │   │ Over     │
        │  <80%    │   │ 80-100%  │   │ Budget   │
        └────┬─────┘   └────┬─────┘   └────┬─────┘
             │              │              │
             │              ▼              ▼
             │        ┌─────────────────────────┐
             │        │  ⚠️ Budget Alert        │
             │        │                         │
             │        │  "Budget kategori ini   │
             │        │   sudah 85% terpakai"   │
             │        │                         │
             │        │  [Batal] [Tetap Simpan] │
             │        └───────────┬─────────────┘
             │                    │
             └────────────────────┤
                                  ▼
                          ┌─────────────────┐
                          │     Save        │
                          │                 │
                          │ - Balance -= Rp │
                          │ - Update budget │
                          │ - Toast confirm │
                          │ - Refresh data  │
                          └─────────────────┘
                                 END
```

### 2.3 View Transaction History

**Goal**: User melihat riwayat transaksi

```
START
  │
  ▼
┌─────────────────┐
│    Dashboard    │
│    atau         │
│  Transactions   │
│  (/transactions)│
└────────┬────────┘
         │
         ▼
┌─────────────────────────────────────────────────┐
│  Transaction List                               │
│                                                 │
│  ┌─────────────────────────────────────────┐   │
│  │ 🔍 Search    [Filter ▼]  [Sort ▼]       │   │
│  └─────────────────────────────────────────┘   │
│                                                 │
│  ┌─────────────────────────────────────────┐   │
│  │ 📅 Hari ini                             │   │
│  │                                         │   │
│  │ ▼ 🍔 Makan siang                        │   │
│  │      -Rp 50.000 | Food | 12:30         │   │
│  │                                         │   │
│  │ ▼ 🚗 Grab ke kantor                     │   │
│  │      -Rp 30.000 | Transport | 08:00    │   │
│  │                                         │   │
│  │ 📅 Kemarin                              │   │
│  │                                         │   │
│  │ ▲ 💼 Gaji bulanan                       │   │
│  │      +Rp 8.000.000 | Salary | 09:00    │   │
│  └─────────────────────────────────────────┘   │
└─────────────────────────────────────────────────┘

User Actions:
├── Click item → View detail / Edit
├── Swipe left → Delete (with confirm)
├── Filter → By date range, category, type
└── Sort → By date, amount
```

---

## 3. Budget Management Flow

### 3.1 Set Budget Flow

**Goal**: User mengatur budget per kategori

```
┌─────────────────────────────────────────────────────────────────┐
│                      SET BUDGET FLOW                            │
└─────────────────────────────────────────────────────────────────┘

START
  │
  ▼
┌─────────────────┐
│    Dashboard    │
│    atau         │
│  Budget Page    │
│  (/budget)      │
└────────┬────────┘
         │
         ▼  Click "Atur Budget"
┌─────────────────────────────────────────────────┐
│  Budget Settings                                │
│                                                 │
│  ┌─────────────────────────────────────────┐   │
│  │ Budget Bulanan Total                    │   │
│  │ Rp 5.000.000                           │   │
│  └─────────────────────────────────────────┘   │
│                                                 │
│  ┌─────────────────────────────────────────┐   │
│  │ Per Kategori:                           │   │
│  │                                         │   │
│  │ 🍔 Makanan          Rp [2.000.000]     │   │
│  │ 🚗 Transportasi     Rp [  800.000]     │   │
│  │ 🛍️ Belanja          Rp [  500.000]     │   │
│  │ 🎬 Hiburan          Rp [  300.000]     │   │
│  │ 📄 Tagihan          Rp [1.000.000]     │   │
│  │ 📝 Lainnya          Rp [  400.000]     │   │
│  │                     ─────────────       │   │
│  │ Total:              Rp 5.000.000       │   │
│  └─────────────────────────────────────────┘   │
│                                                 │
│  Threshold Settings:                            │
│  ├── Warning at: [80]%                         │
│  └── Critical at: [100]%                       │
│                                                 │
│              [Batal]  [💾 Simpan]              │
└────────────────────────┬────────────────────────┘
                         │
                         ▼  Save
                  ┌─────────────┐
                  │   Success   │
                  │             │
                  │ - Settings  │
                  │   saved     │
                  │ - Toast     │
                  │   confirm   │
                  └─────────────┘
                       END
```

### 3.2 Budget Monitoring Flow

**Goal**: User memantau penggunaan budget

```
┌─────────────────────────────────────────────────┐
│  BUDGET OVERVIEW                                │
│                                                 │
│  Periode: Maret 2026                            │
│  Tersisa: 15 hari                               │
│                                                 │
│  ┌─────────────────────────────────────────┐   │
│  │ Total Budget                            │   │
│  │ ████████████░░░░░░  Rp 3.2jt / 5jt     │   │
│  │ 64% terpakai                            │   │
│  └─────────────────────────────────────────┘   │
│                                                 │
│  Per Kategori:                                  │
│                                                 │
│  🍔 Makanan                                     │
│  ██████████████░░░  Rp 1.8jt / 2jt    90% ⚠️  │
│                                                 │
│  🚗 Transport                                   │
│  ████████░░░░░░░░░  Rp 400rb / 800rb  50% ✅  │
│                                                 │
│  🛍️ Shopping                                    │
│  ████████████████░  Rp 420rb / 500rb  84% ⚠️  │
│                                                 │
│  🎬 Hiburan                                     │
│  ██████████████████  Rp 350rb / 300rb 117% 🚨 │
│                                                 │
└─────────────────────────────────────────────────┘

Legend:
✅ < 80%  : Aman
⚠️ 80-100%: Warning
🚨 > 100% : Overbudget
```

---

## 4. Savings Mode Flow

### 4.1 Auto-Activation Flow

**Goal**: Mode Hemat aktif otomatis saat kondisi kritis

```
┌─────────────────────────────────────────────────────────────────┐
│                SAVINGS MODE AUTO-ACTIVATION                     │
└─────────────────────────────────────────────────────────────────┘

[System monitors continuously]
         │
         ▼
┌─────────────────────────────────────┐
│        Check Trigger Conditions      │
│                                      │
│ Condition 1: Saldo < 20% income?     │
│ Condition 2: Budget usage > 90%?     │
│ Condition 3: High spending rate?     │
└──────────────────┬───────────────────┘
                   │
        ┌──────────┴──────────┐
        │                     │
        ▼                     ▼
   All FALSE             Any TRUE
        │                     │
        ▼                     ▼
   Continue              ┌─────────────────────────┐
   Normal Mode           │   ACTIVATE SAVINGS MODE │
                         └───────────┬─────────────┘
                                     │
                                     ▼
                         ┌─────────────────────────┐
                         │  📱 Push Notification   │
                         │                         │
                         │  "Mode Hemat telah      │
                         │   diaktifkan. Saldo     │
                         │   tersisa Rp 500.000    │
                         │   untuk 10 hari."       │
                         └───────────┬─────────────┘
                                     │
                                     ▼
                         ┌─────────────────────────┐
                         │   Dashboard Updated     │
                         │                         │
                         │ - Savings Mode badge    │
                         │ - Restricted categories │
                         │ - Daily allowance       │
                         │ - Recovery tracker      │
                         └─────────────────────────┘
```

### 4.2 Expense During Savings Mode

**Goal**: User mencoba spending saat Mode Hemat aktif

```
User Input Expense
        │
        ▼
┌─────────────────────────┐
│  Check: Savings Mode?   │
└───────────┬─────────────┘
            │
     ┌──────┴──────┐
     │             │
     ▼             ▼
   OFF           ON
     │             │
     │             ▼
     │    ┌─────────────────────────┐
     │    │  Check Category Type    │
     │    └───────────┬─────────────┘
     │                │
     │         ┌──────┴──────┐
     │         │             │
     │         ▼             ▼
     │    Essential    Non-Essential
     │         │             │
     │         ▼             ▼
     │    ┌────────┐   ┌────────────────────┐
     │    │ Proceed│   │ ⚠️ Warning Modal   │
     │    │ with   │   │                    │
     │    │ normal │   │ "Kamu dalam Mode   │
     │    │ flow   │   │  Hemat. Kategori   │
     │    └────────┘   │  ini restricted."  │
     │                 │                    │
     │                 │ [Batal] [Override] │
     │                 └─────────┬──────────┘
     │                           │
     │                    User chooses
     │                           │
     │              ┌────────────┴────────────┐
     │              │                         │
     │              ▼                         ▼
     │         [Batal]                   [Override]
     │              │                         │
     │              ▼                         ▼
     │         Cancel                   Log override
     │         Transaction              Proceed with
     │                                  expense
     │                                       │
     └───────────────────────────────────────┤
                                             ▼
                                      Save Transaction
```

### 4.3 Deactivation Flow

**Goal**: Keluar dari Mode Hemat

```
┌─────────────────────────────────────────────────────────────────┐
│              SAVINGS MODE DEACTIVATION                          │
└─────────────────────────────────────────────────────────────────┘

Trigger:
├── Auto: End of budget period (new month)
├── Auto: Balance > threshold after income
└── Manual: User request deactivation

Manual Deactivation:
        │
        ▼
┌─────────────────────────┐
│  Click "Keluar Mode     │
│  Hemat"                 │
└───────────┬─────────────┘
            │
            ▼
┌─────────────────────────────────┐
│  ⚠️ Confirmation Modal          │
│                                 │
│  "Apakah kamu yakin keluar      │
│   dari Mode Hemat?"             │
│                                 │
│  Status saat ini:               │
│  - Saldo: Rp 500.000            │
│  - Hari tersisa: 8              │
│  - Daily allowance: Rp 62.500   │
│                                 │
│  💡 Tip: Tetap di Mode Hemat    │
│     sampai gajian untuk hasil   │
│     terbaik.                    │
│                                 │
│  [Tetap Mode Hemat] [Keluar]    │
└────────────────┬────────────────┘
                 │
        ┌────────┴────────┐
        │                 │
        ▼                 ▼
    [Tetap]           [Keluar]
        │                 │
        ▼                 ▼
    Close Modal      Deactivate
                          │
                          ▼
                    ┌─────────────┐
                    │   Success   │
                    │             │
                    │ "Mode Hemat │
                    │  dinonaktif-│
                    │  kan"       │
                    └─────────────┘
```

---

## 5. Analytics Flow

### 5.1 View Reports

**Goal**: User melihat laporan keuangan

```
┌─────────────────────────────────────────────────────────────────┐
│                    ANALYTICS DASHBOARD                          │
└─────────────────────────────────────────────────────────────────┘

User navigates to Analytics (/analytics)
        │
        ▼
┌─────────────────────────────────────────────────┐
│  📊 Analisis Keuangan                           │
│                                                 │
│  Periode: [Maret 2026 ▼]                        │
│                                                 │
│  ┌──────────────────────────────────────────┐  │
│  │  Summary Cards                            │  │
│  │  ┌────────┐ ┌────────┐ ┌────────┐        │  │
│  │  │Income  │ │Expense │ │Balance │        │  │
│  │  │+8jt    │ │-3.2jt  │ │+4.8jt  │        │  │
│  │  └────────┘ └────────┘ └────────┘        │  │
│  └──────────────────────────────────────────┘  │
│                                                 │
│  ┌──────────────────────────────────────────┐  │
│  │  Expense by Category (Pie Chart)         │  │
│  │                                          │  │
│  │       🥧                                 │  │
│  │    Makanan 56%                           │  │
│  │    Transport 12%                         │  │
│  │    Shopping 15%                          │  │
│  │    Others 17%                            │  │
│  └──────────────────────────────────────────┘  │
│                                                 │
│  ┌──────────────────────────────────────────┐  │
│  │  Daily Spending Trend (Line Chart)       │  │
│  │                                          │  │
│  │  📈 ___/\___/\_____/\___                │  │
│  │                                          │  │
│  └──────────────────────────────────────────┘  │
│                                                 │
│  ┌──────────────────────────────────────────┐  │
│  │  Top Expenses                            │  │
│  │                                          │  │
│  │  1. Makan: Rp 1.800.000                  │  │
│  │  2. Belanja: Rp 420.000                  │  │
│  │  3. Transport: Rp 400.000                │  │
│  └──────────────────────────────────────────┘  │
│                                                 │
│  ┌──────────────────────────────────────────┐  │
│  │  Non-Essential Summary                   │  │
│  │                                          │  │
│  │  Total: Rp 770.000 (24% of expenses)     │  │
│  │  💡 "Lebih rendah 15% dari bulan lalu"   │  │
│  └──────────────────────────────────────────┘  │
└─────────────────────────────────────────────────┘
```

---

## 6. Profile & Settings Flow

### 6.1 Update Profile

**Goal**: User mengubah data profil

```
Dashboard → Profile/Settings → Edit Profile
        │
        ▼
┌─────────────────────────────────────────────────┐
│  Profil Saya                                    │
│                                                 │
│  ┌─────────────────────────────────────────┐   │
│  │         [👤 Avatar]                     │   │
│  │         Klik untuk ganti foto           │   │
│  └─────────────────────────────────────────┘   │
│                                                 │
│  Nama          [Rina Permatasari         ]     │
│  Email         [rina@email.com           ]     │
│  Telepon       [08123456789              ]     │
│                                                 │
│  ───────────────────────────────────────────   │
│                                                 │
│  Pengaturan Keuangan                            │
│  Income Bulanan  [Rp 5.000.000           ]     │
│  Target Savings  [10]%                         │
│  Budget Default  [Rp 4.000.000           ]     │
│                                                 │
│  ───────────────────────────────────────────   │
│                                                 │
│  Pengaturan Mode Hemat                          │
│  Min Balance Threshold  [Rp 500.000      ]     │
│  Auto-Activate          [✓]                    │
│                                                 │
│                    [💾 Simpan Perubahan]       │
└─────────────────────────────────────────────────┘
```

---

## 7. Error Handling Flows

### 7.1 Network Error

```
API Call Failed (Network Error)
        │
        ▼
┌─────────────────────────────────────┐
│  ❌ Error State                      │
│                                      │
│  "Gagal terhubung ke server.        │
│   Periksa koneksi internet Anda."   │
│                                      │
│          [🔄 Coba Lagi]             │
└─────────────────────────────────────┘
```

### 7.2 Validation Error

```
Form Submit with Invalid Data
        │
        ▼
┌─────────────────────────────────────┐
│  Form Field with Error              │
│                                      │
│  Jumlah *                            │
│  [_______________] ← Border red     │
│  ⚠️ Jumlah harus diisi              │
│                                      │
│  Kategori *                          │
│  [Pilih kategori ▼] ← Border red    │
│  ⚠️ Pilih salah satu kategori       │
└─────────────────────────────────────┘
```

---

## 8. Flow Summary

| Flow         | Entry Point        | End Point            |
| ------------ | ------------------ | -------------------- |
| Registration | Landing → Register | Dashboard            |
| Login        | Landing → Login    | Dashboard            |
| Add Income   | Dashboard → Add    | Dashboard (updated)  |
| Add Expense  | Dashboard → Add    | Dashboard (updated)  |
| View History | Dashboard/Sidebar  | Transaction List     |
| Set Budget   | Dashboard/Budget   | Budget Settings      |
| Savings Mode | Auto/Manual        | Mode Active/Inactive |
| Analytics    | Sidebar            | Reports View         |
| Profile      | Sidebar → Profile  | Profile Updated      |

---

_Dokumen ini adalah bagian dari dokumentasi QashFin Project._
