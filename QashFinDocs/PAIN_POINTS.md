# 🎯 Pain Points & Solutions - QashFin

**Version**: 1.0  
**Date**: 10 Maret 2026  
**Status**: Planning

---

## Overview

Dokumen ini mengidentifikasi masalah-masalah utama yang dihadapi target user dalam mengelola keuangan pribadi, beserta solusi yang ditawarkan oleh QashFin.

---

## 1. Tidak Tahu Kemana Uang Pergi

### Pain Point

> "Gaji baru masuk seminggu yang lalu, kok sudah tinggal setengah? Padahal rasanya nggak beli apa-apa yang mahal."

**Deskripsi Masalah:**

- User tidak memiliki gambaran jelas tentang alokasi pengeluaran
- Transaksi kecil sering dilupakan namun akumulasinya signifikan
- Tidak ada tracking sistematis untuk setiap pengeluaran
- Rekening bank hanya menunjukkan nominal, bukan categorization

**Impact:**

- Tidak bisa mengidentifikasi area yang perlu dikurangi
- Kesulitan membuat keputusan finansial yang informed
- Siklus "uang datang, uang pergi" terus berulang
- Frustasi dan stress tentang kondisi keuangan

**User Quote:**

> "Setiap bulan sama saja. Gaji masuk, tahu-tahu habis. Tidak pernah tahu kenapa."

### Solution by QashFin 💡

**Fitur: Auto-Categorized Transaction Tracking**

| Feature               | Implementation                               |
| --------------------- | -------------------------------------------- |
| **Quick Entry**       | Input transaksi dalam <5 detik               |
| **Smart Categories**  | 8+ kategori default yang relevan             |
| **Real-Time Summary** | Dashboard menampilkan breakdown per kategori |
| **Visual Charts**     | Pie/bar chart untuk visualisasi alokasi      |
| **Period Comparison** | Bandingkan pengeluaran period-to-period      |

**How It Works:**

```
User Input Expense → Auto-Categorize → Update Dashboard
                                      ↓
                            Category Breakdown Visual
                                      ↓
                            Insight: "Minggu ini kamu spending 40% untuk Food"
```

**Expected Outcome:**

- ✅ User tahu exactly kemana uang pergi
- ✅ Bisa identify top spending categories
- ✅ Data-driven decisions untuk pengurangan
- ✅ Awareness meningkat secara otomatis

---

## 2. Pengeluaran Impulsif yang Tidak Terkontrol

### Pain Point

> "Flash sale lagi! Diskon 70%! Ya sudah, checkout dulu. Padahal sebenarnya nggak butuh."

**Deskripsi Masalah:**

- Keputusan pembelian dibuat tanpa pertimbangan kondisi keuangan
- Tidak ada "rem" atau checkpoint sebelum spending
- Dopamine dari belanja mengalahkan logika
- Penyesalan datang setelah melihat saldo

**Impact:**

- Budget jebol sebelum akhir bulan
- Tabungan tidak pernah tercapai
- Belanja barang yang tidak terpakai
- Stress finansial yang berulang

**User Quote:**

> "Tadi pagi masih bilang mau hemat. Sore sudah checkout 3 item di online shop."

### Solution by QashFin 💡

**Fitur: Budget Alert System & Mode Hemat**

| Feature                | Implementation                           |
| ---------------------- | ---------------------------------------- |
| **Pre-Spending Check** | Visual sisa budget saat input expense    |
| **Warning Threshold**  | Alert saat budget >80% terpakai          |
| **Cooling Period**     | Konfirmasi extra untuk pengeluaran besar |
| **Mode Hemat**         | Auto-activate saat kondisi kritis        |
| **Non-Essential Flag** | Label untuk kategori yang bisa dikurangi |

**Alert Flow:**

```
┌─────────────────────────────────────┐
│  🛍️ Pengeluaran: Rp 500.000        │
│  Kategori: Shopping                 │
│                                     │
│  ⚠️ WARNING                         │
│  Budget Shopping sudah 85% terpakai │
│  Sisa: Rp 150.000 untuk 12 hari    │
│                                     │
│  [Cancel] [Proceed Anyway]          │
└─────────────────────────────────────┘
```

**Expected Outcome:**

- ✅ "Rem" otomatis sebelum spending
- ✅ Awareness real-time tentang impact
- ✅ Berkurangnya impulse buying
- ✅ Budget lebih terjaga

---

## 3. Kesulitan Menabung

### Pain Point

> "Niat awal tahun mau nabung 10% dari gaji. Sudah bulan ke-6, tabungan masih Rp 0."

**Deskripsi Masalah:**

- Tidak ada alokasi sistematis untuk tabungan
- Menabung "sisa" yang biasanya tidak pernah ada
- Tidak ada mekanisme enforcement untuk saving
- Goal tabungan terlalu abstrak

**Impact:**

- Tidak ada emergency fund
- Tidak bisa mencapai financial goals
- Vulnerable terhadap unexpected expenses
- Tidak ada progress finansial berarti

**User Quote:**

> "Tabungan selalu jadi prioritas terakhir. Yang ada malah nggak pernah ketabung."

### Solution by QashFin 💡

**Fitur: Savings Nudge & Goal Tracking**

| Feature                    | Implementation                                     |
| -------------------------- | -------------------------------------------------- |
| **Savings Reminder**       | Prompt untuk alokasikan tabungan saat income masuk |
| **Auto-Deduct Mental**     | Saldo yang ditampilkan sudah minus target tabungan |
| **Progress Visualization** | Visual progress menuju goal                        |
| **Savings Mode**           | Restrict spending saat jauh dari target            |
| **Milestone Celebration**  | Feedback positif saat mencapai milestone           |

**Mental Model:**

```
Actual Balance: Rp 5.000.000
Savings Target: Rp 500.000 (10%)
─────────────────────────────────
Displayed "Spendable": Rp 4.500.000

"Kamu punya Rp 4.500.000 untuk digunakan bulan ini"
```

**Expected Outcome:**

- ✅ Tabungan jadi "non-negotiable"
- ✅ Visual progress memberikan motivasi
- ✅ Behavioral shift: save first, spend second
- ✅ Achievable monthly savings goals

---

## 4. Budget Tidak Termonitor

### Pain Point

> "Bulan lalu set budget 2 juta untuk makan. Tidak tahu ternyata sudah 3 juta."

**Deskripsi Masalah:**

- Budget dibuat tapi tidak dimonitor secara aktif
- Tidak ada alert sistem ketika mendekati limit
- Discovery terlalu late (setelah overbudget)
- No accountability mechanism

**Impact:**

- Budget menjadi sia-sia
- Overbudget terus berulang
- Tidak ada learning dari pattern
- Financial planning tidak efektif

**User Quote:**

> "Bikin budget cuma exercise di awal bulan. Setelah itu ya tidak dipakai."

### Solution by QashFin 💡

**Fitur: Active Budget Monitoring**

| Feature                 | Implementation                                  |
| ----------------------- | ----------------------------------------------- |
| **Real-Time Tracking**  | Budget usage di-update setiap transaksi         |
| **Visual Progress Bar** | Indicator visual di dashboard                   |
| **Threshold Alerts**    | Notifikasi di 50%, 80%, 100%                    |
| **Projection**          | Estimasi apakah budget cukup sampai akhir bulan |
| **Category Drill-Down** | Detail breakdown per sub-kategori               |

**Budget Status Display:**

```
┌─────────────────────────────────────────────────┐
│  📊 Budget Status                               │
│                                                 │
│  Makanan                                        │
│  ████████████░░░░░░  Rp 1.800.000 / Rp 2.000.000│
│  ⚠️ 90% - Tersisa 8 hari                        │
│                                                 │
│  Transportasi                                   │
│  ████████░░░░░░░░░░  Rp 400.000 / Rp 800.000   │
│  ✅ 50% - Aman                                  │
│                                                 │
│  Shopping                                       │
│  ████████████████░░  Rp 850.000 / Rp 500.000   │
│  🚨 170% - OVER BUDGET                          │
└─────────────────────────────────────────────────┘
```

**Expected Outcome:**

- ✅ Budget selalu ter-monitor
- ✅ Early warning sebelum overbudget
- ✅ Real-time visibility
- ✅ Actionable insights

---

## 5. Tidak Ada Kontrol Saat "Desperate Mode"

### Pain Point

> "Tanggal tua, saldo tinggal 500rb, tapi masih 10 hari lagi sampai gajian. Habis deh jajan terus."

**Deskripsi Masalah:**

- Ketika kondisi sudah kritis, tidak ada intervensi
- "Pasrah" dan spending tetap jalan
- Tidak ada mekanisme recovery
- Cycle of desperation berulang

**Impact:**

- Kondisi keuangan makin parah
- Berhutang atau minta pinjaman
- Stress level tinggi
- Tidak pernah belajar dari pengalaman

**User Quote:**

> "Ya sudah, tinggal segini, mau gimana lagi. Kalau habis ya pinjam dulu."

### Solution by QashFin 💡

**Fitur: Auto-Activated Savings Mode**

| Feature                   | Implementation                          |
| ------------------------- | --------------------------------------- |
| **Auto Trigger**          | Aktif saat saldo di bawah threshold     |
| **Restricted Categories** | Block/warn untuk kategori non-essential |
| **Daily Allowance**       | Rekomendasi spending harian yang aman   |
| **Recovery Tracker**      | Countdown sampai kondisi "aman"         |
| **Emergency Override**    | Opsi bypass dengan konfirmasi extra     |

**Mode Hemat UX:**

```
┌─────────────────────────────────────────────────┐
│  🛡️ MODE HEMAT AKTIF                           │
│                                                 │
│  Saldo tersisa: Rp 500.000                      │
│  Hari sampai gajian: 10 hari                    │
│  Rekomendasi harian: Rp 50.000                  │
│                                                 │
│  ─────────────────────────────────────          │
│                                                 │
│  ✅ Kategori AMAN:                              │
│     Food (Essential), Transport, Bills          │
│                                                 │
│  ⚠️ Kategori RESTRICTED:                        │
│     Shopping, Entertainment, Lifestyle          │
│                                                 │
│  ─────────────────────────────────────          │
│                                                 │
│  Progress: 2/10 hari berhasil hemat             │
│  ████░░░░░░ 20%                                 │
│                                                 │
│           [Keluar dari Mode Hemat]               │
└─────────────────────────────────────────────────┘
```

**Auto Trigger Conditions:**

1. Saldo < 20% dari income bulanan
2. Pengeluaran bulan ini > 90% budget total
3. Spending rate terlalu tinggi (projection habis sebelum gajian)

**Expected Outcome:**

- ✅ Intervensi otomatis saat kondisi kritis
- ✅ Guided recovery dengan target harian
- ✅ Gamification untuk bertahan
- ✅ Breaking the cycle of desperation

---

## 6. Rekap Pengeluaran Tidak Penting

### Pain Point

> "Kalau ditotal, ternyata langganan Netflix + Spotify + YouTube Premium + dll sudah hampir 500rb/bulan."

**Deskripsi Masalah:**

- Subscription dan pengeluaran berulang yang dilupakan
- Tidak ada visibility terhadap "bocoran kecil"
- Akumulasi expenses tidak penting yang signifikan
- Tidak sadar berapa total non-essential spending

**Impact:**

- Uang habis untuk hal yang tidak disadari
- Sulit cut expenses karena tidak tahu mana yang bisa dihemat
- Subscription yang tidak terpakai tetap jalan
- Lost opportunity cost for savings/investment

**User Quote:**

> "Pas di-total ternyata pengeluaran tidak penting sebulan bisa 2 juta lebih."

### Solution by QashFin 💡

**Fitur: Non-Essential Spending Recap**

| Feature              | Implementation                                |
| -------------------- | --------------------------------------------- |
| **Category Tagging** | Mark kategori sebagai essential/non-essential |
| **Monthly Summary**  | Rekap total non-essential spending            |
| **Comparison**       | Bandingkan dengan bulan sebelumnya            |
| **Highlight Items**  | List pengeluaran terbesar yang non-essential  |
| **Recommendation**   | Suggest mana yang bisa di-cut                 |

**Non-Essential Report:**

```
┌─────────────────────────────────────────────────┐
│  📋 Rekap Pengeluaran Non-Essential             │
│  Periode: Februari 2026                         │
│                                                 │
│  Total: Rp 2.150.000 (27% dari total expense)   │
│  vs Januari: +Rp 350.000 (↑19%)                 │
│                                                 │
│  ─────────────────────────────────────          │
│                                                 │
│  🛍️ Shopping: Rp 1.200.000                      │
│     • Baju (3x): Rp 750.000                     │
│     • Aksesoris: Rp 450.000                     │
│                                                 │
│  🎬 Entertainment: Rp 650.000                   │
│     • Nonton bioskop (4x): Rp 280.000           │
│     • Netflix: Rp 150.000                       │
│     • Spotify: Rp 55.000                        │
│     • Games: Rp 165.000                         │
│                                                 │
│  ☕ Lifestyle: Rp 300.000                       │
│     • Kopi (15x): Rp 300.000                    │
│                                                 │
│  ─────────────────────────────────────          │
│                                                 │
│  💡 Insight: Jika kopi dikurangi 50%,           │
│     kamu bisa tambah tabungan Rp 150.000/bulan  │
│                                                 │
└─────────────────────────────────────────────────┘
```

**Expected Outcome:**

- ✅ Visibility terhadap spending tidak penting
- ✅ Identify area untuk penghematan
- ✅ Actionable recommendations
- ✅ Behavioral awareness meningkat

---

## 7. Summary: Pain Points → Solutions Matrix

| #   | Pain Point                       | Solution                  | Key Feature          |
| --- | -------------------------------- | ------------------------- | -------------------- |
| 1   | Tidak tahu kemana uang pergi     | Auto-categorized tracking | Dashboard & Charts   |
| 2   | Pengeluaran impulsif             | Budget alerts & warnings  | Alert System         |
| 3   | Kesulitan menabung               | Savings nudge & goals     | Goal Tracking        |
| 4   | Budget tidak termonitor          | Active monitoring         | Real-time Progress   |
| 5   | Tidak ada kontrol saat desperate | Mode Hemat otomatis       | Auto Savings Mode    |
| 6   | Tidak sadar non-essential        | Recap & categorization    | Non-Essential Report |

---

## 8. Design Thinking Approach

### Empathize

- Interview dengan target users
- Observasi perilaku finansial
- Survey tentang pain points

### Define

- User personas (Rina, Bayu, Maya)
- Problem statements
- HMW (How Might We) questions

### Ideate

- Feature brainstorming
- Prioritization (Must-have vs Nice-to-have)
- User story mapping

### Prototype

- Low-fidelity wireframes
- User flow diagrams
- Interactive prototypes

### Test

- User testing sessions
- Feedback collection
- Iteration based on insights

---

## 9. Behavioral Finance Principles Applied

| Principle             | Application in QashFin                                    |
| --------------------- | --------------------------------------------------------- |
| **Nudging**           | Alert dan warning untuk guide behavior                    |
| **Loss Aversion**     | Framing pengeluaran sebagai "loss" dari savings potential |
| **Mental Accounting** | Clear categorization untuk setiap transaksi               |
| **Present Bias**      | Immediate feedback setelah setiap transaksi               |
| **Anchoring**         | Budget sebagai anchor untuk spending decisions            |
| **Social Proof**      | (Future) Compare dengan benchmark/peer average            |

---

## 10. Conclusion

QashFin dirancang untuk menyelesaikan **6 pain points utama** yang dihadapi individu dalam mengelola keuangan pribadi. Dengan pendekatan **behavioral finance** dan **design thinking**, setiap fitur dibangun tidak hanya sebagai tools, tetapi sebagai **partner** yang aktif membantu user membentuk kebiasaan keuangan yang lebih sehat.

**Core Value Proposition:**

> "QashFin bukan sekadar mencatat uangmu, tapi menjaga uangmu."

---

_Dokumen ini adalah bagian dari dokumentasi QashFin Project._
