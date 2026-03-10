# Product Requirements Document (PRD) - QashFin

**Version**: 1.0  
**Date**: 10 Maret 2026  
**Status**: Planning  
**Product**: QashFin - Personal Finance Manager

---

## 1. Executive Summary

**QashFin** adalah aplikasi manajemen keuangan pribadi berbasis web yang dirancang sebagai solusi **painkiller** untuk membantu pengguna mengelola keuangan mereka secara efektif. Berbeda dengan aplikasi pencatat keuangan biasa, QashFin memberikan:

- **Pencatatan real-time** dengan perhitungan saldo otomatis
- **Deteksi overbudget** untuk mencegah pengeluaran berlebihan
- **Mode Hemat otomatis** yang teraktivasi saat kondisi keuangan kritis
- **Peringatan dini** untuk menjaga kesehatan finansial

Aplikasi ini menggunakan pendekatan **Design Thinking** dan prinsip **Behavioral Finance** untuk membantu individu membangun kebiasaan keuangan yang lebih sehat, mengurangi pengeluaran impulsif, dan mendukung stabilitas finansial jangka panjang.

---

## 2. Objectives

### Primary Objectives

| #   | Objective                         | Description                                                               | Success Criteria                                             |
| --- | --------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 1   | **Pencatatan Keuangan Real-Time** | Memungkinkan user mencatat transaksi dengan saldo yang terupdate otomatis | Setiap transaksi tersimpan dalam <2 detik, saldo akurat 100% |
| 2   | **Budget Monitoring**             | Membantu user memantau pengeluaran terhadap budget yang ditetapkan        | Alert muncul saat >80% budget tercapai                       |
| 3   | **Behavioral Nudging**            | Mendorong kebiasaan keuangan positif melalui Mode Hemat                   | Mode Hemat auto-aktif saat kondisi kritis                    |
| 4   | **Financial Insights**            | Memberikan visibility tentang pola pengeluaran                            | Dashboard menampilkan analytics real-time                    |

### Secondary Objectives

| #   | Objective         | Description                                         |
| --- | ----------------- | --------------------------------------------------- |
| 1   | **Ease of Use**   | Interface yang intuitif tanpa learning curve tinggi |
| 2   | **Data Security** | Keamanan data finansial pengguna                    |
| 3   | **Cross-Device**  | Akses dari berbagai device (responsive)             |
| 4   | **Performance**   | Loading time dan response yang cepat                |

---

## 3. User Roles

### 3.1 Regular User

**Description**: Pengguna utama aplikasi yang mengelola keuangan pribadi mereka.

| Access     | Description                         |
| ---------- | ----------------------------------- |
| Dashboard  | Melihat ringkasan keuangan pribadi  |
| Transaksi  | CRUD pemasukan dan pengeluaran      |
| Budget     | Setting dan monitoring budget       |
| Mode Hemat | Aktivasi manual/otomatis mode hemat |
| Analytics  | Melihat laporan dan grafik keuangan |
| Profile    | Mengelola data profil pribadi       |

### 3.2 Admin (Future Phase)

**Description**: Administrator sistem untuk mengelola aplikasi.

| Access          | Description                  |
| --------------- | ---------------------------- |
| User Management | Melihat statistik pengguna   |
| System Config   | Konfigurasi default kategori |
| Reports         | Generate laporan sistem      |

> **Note**: Role Admin tidak termasuk dalam scope MVP (Phase 1)

---

## 4. Features & Status

### A. Core Features (P0 - Must Have)

| Feature                      | Description                                   | Priority | Status      |
| ---------------------------- | --------------------------------------------- | -------- | ----------- |
| **User Registration**        | Pendaftaran akun baru dengan email & password | P0       | ⏳ Planning |
| **User Login**               | Autentikasi user dengan JWT                   | P0       | ⏳ Planning |
| **Income Recording**         | Mencatat pemasukan dengan kategori            | P0       | ⏳ Planning |
| **Expense Recording**        | Mencatat pengeluaran dengan kategori          | P0       | ⏳ Planning |
| **Auto Balance Calculation** | Perhitungan saldo real-time                   | P0       | ⏳ Planning |
| **Transaction History**      | Daftar riwayat semua transaksi                | P0       | ⏳ Planning |
| **Dashboard Summary**        | Ringkasan kondisi keuangan                    | P0       | ⏳ Planning |

### B. Budget Features (P0 - Must Have)

| Feature                  | Description                                | Priority | Status      |
| ------------------------ | ------------------------------------------ | -------- | ----------- |
| **Budget Setting**       | Mengatur budget per kategori/total         | P0       | ⏳ Planning |
| **Budget Monitoring**    | Memantau penggunaan budget                 | P0       | ⏳ Planning |
| **Overbudget Detection** | Mendeteksi pengeluaran melebihi budget     | P0       | ⏳ Planning |
| **Budget Alert**         | Notifikasi ketika mendekati/melewati batas | P0       | ⏳ Planning |

### C. Smart Features (P1 - Should Have)

| Feature                 | Description                           | Priority | Status      |
| ----------------------- | ------------------------------------- | -------- | ----------- |
| **Savings Mode**        | Mode Hemat otomatis saat saldo kritis | P1       | ⏳ Planning |
| **Non-Essential Recap** | Rekap pengeluaran tidak penting       | P1       | ⏳ Planning |
| **Spending Analysis**   | Analisis pola pengeluaran             | P1       | ⏳ Planning |
| **Category Suggestion** | Saran kategori berdasarkan deskripsi  | P1       | ⏳ Planning |

### D. Reporting Features (P2 - Nice to Have)

| Feature            | Description                     | Priority | Status      |
| ------------------ | ------------------------------- | -------- | ----------- |
| **Monthly Report** | Laporan bulanan otomatis        | P2       | ⏳ Planning |
| **Expense Chart**  | Grafik pengeluaran per kategori | P2       | ⏳ Planning |
| **Trend Analysis** | Tren pengeluaran over time      | P2       | ⏳ Planning |
| **Export Data**    | Export data ke CSV/PDF          | P2       | ⏳ Planning |

---

## 5. Feature Details

### 5.1 Transaction Management

#### Income Recording

```
User Story: Sebagai user, saya ingin mencatat pemasukan sehingga saldo saya ter-update otomatis

Acceptance Criteria:
- User dapat input: jumlah, kategori, tanggal, deskripsi
- Saldo bertambah sesuai jumlah yang diinput
- Transaksi tersimpan dengan timestamp
- Konfirmasi sukses ditampilkan
```

#### Expense Recording

```
User Story: Sebagai user, saya ingin mencatat pengeluaran dan melihat impact ke budget saya

Acceptance Criteria:
- User dapat input: jumlah, kategori, tanggal, deskripsi
- Saldo berkurang sesuai jumlah yang diinput
- Budget terkait ter-update
- Warning muncul jika mendekati/melebihi budget
- Opsi tandai sebagai "non-essential"
```

### 5.2 Budget Management

#### Budget Setting

```
User Story: Sebagai user, saya ingin mengatur budget bulanan per kategori

Acceptance Criteria:
- User dapat set budget untuk setiap kategori
- Budget dapat diset sebagai monthly recurring
- Limit minimum dan maximum dapat dikonfigurasi
- Total budget overview tersedia
```

#### Overbudget Alert

```
User Story: Sebagai user, saya ingin diperingatkan saat pengeluaran mendekati atau melebihi budget

Acceptance Criteria:
- Alert muncul saat penggunaan >= 80% (warning)
- Alert muncul saat penggunaan >= 100% (danger)
- Visual indicator di dashboard dan transaksi
- Rekomendasi aksi untuk mengurangi spending
```

### 5.3 Savings Mode (Mode Hemat)

#### Auto-Activation

```
User Story: Sebagai user, saya ingin Mode Hemat aktif otomatis saat kondisi kritis

Trigger Conditions:
- Saldo dibawah threshold minimum (configurable)
- Total budget terpakai > 90%
- Spending rate tinggi dalam periode tertentu

Behavior saat Mode Hemat aktif:
- Warning pada setiap pengeluaran baru
- Highlight kategori non-essential
- Saran penghematan ditampilkan
- Recovery tracking (kapan bisa keluar dari mode hemat)
```

### 5.4 Dashboard

#### Dashboard Components

```
┌─────────────────────────────────────────────────────────────┐
│  DASHBOARD                                                  │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │   SALDO     │  │  INCOME     │  │  EXPENSE    │         │
│  │ Rp 5.000.000│  │ Rp 8.000.000│  │ Rp 3.000.000│         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
│                                                             │
│  ┌──────────────────────────────────────────────────┐      │
│  │  BUDGET STATUS                                   │      │
│  │  ████████████░░░░░░░░  60%                      │      │
│  │  Terpakai: Rp 3.000.000 / Rp 5.000.000          │      │
│  └──────────────────────────────────────────────────┘      │
│                                                             │
│  ┌──────────────────────────────────────────────────┐      │
│  │  RECENT TRANSACTIONS                             │      │
│  │  ▼ Makan siang         -Rp 50.000    Food       │      │
│  │  ▼ Grab                -Rp 30.000    Transport  │      │
│  │  ▲ Gaji               +Rp 8.000.000  Salary     │      │
│  └──────────────────────────────────────────────────┘      │
│                                                             │
│  ┌──────────────────────────────────────────────────┐      │
│  │  MODE HEMAT STATUS                               │      │
│  │  ⚪ Inactive                                     │      │
│  └──────────────────────────────────────────────────┘      │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 6. Categories

### Default Income Categories

| Category        | Icon | Color  |
| --------------- | ---- | ------ |
| Gaji (Salary)   | 💼   | green  |
| Bonus           | 🎁   | green  |
| Investasi       | 📈   | blue   |
| Freelance       | 💻   | purple |
| Gift            | 🎀   | pink   |
| Lainnya (Other) | 📝   | gray   |

### Default Expense Categories

| Category                | Icon | Color  | Priority      |
| ----------------------- | ---- | ------ | ------------- |
| Makanan (Food)          | 🍔   | orange | Essential     |
| Transportasi            | 🚗   | blue   | Essential     |
| Belanja (Shopping)      | 🛍️   | pink   | Non-Essential |
| Hiburan (Entertainment) | 🎬   | purple | Non-Essential |
| Tagihan (Bills)         | 📄   | red    | Essential     |
| Kesehatan (Health)      | ⚕️   | green  | Essential     |
| Pendidikan (Education)  | 📚   | indigo | Essential     |
| Lainnya (Other)         | 📝   | gray   | Non-Essential |

---

## 7. Non-Functional Requirements

### 7.1 Performance

| Metric              | Requirement |
| ------------------- | ----------- |
| Page Load Time      | < 3 seconds |
| API Response Time   | < 200ms     |
| Time to Interactive | < 2 seconds |
| Database Query Time | < 100ms     |

### 7.2 Security

| Requirement      | Implementation                    |
| ---------------- | --------------------------------- |
| Authentication   | JWT with secure httpOnly cookies  |
| Password         | bcrypt hashing with salt          |
| Data Protection  | HTTPS/TLS encryption              |
| Input Validation | Server-side validation with Zod   |
| SQL Injection    | Prisma ORM parameterized queries  |
| XSS              | React auto-escaping + CSP headers |

### 7.3 Responsiveness

| Breakpoint     | Device  | Layout        |
| -------------- | ------- | ------------- |
| < 640px        | Mobile  | Single column |
| 640px - 1024px | Tablet  | Two columns   |
| > 1024px       | Desktop | Full layout   |

### 7.4 Accessibility

| Requirement         | Standard                  |
| ------------------- | ------------------------- |
| Color Contrast      | WCAG 2.1 Level AA (4.5:1) |
| Keyboard Navigation | Full support              |
| Screen Reader       | ARIA labels               |
| Focus Indicators    | Visible focus states      |

### 7.5 Reliability

| Metric        | Target                      |
| ------------- | --------------------------- |
| Uptime        | 99.5%                       |
| Data Accuracy | 100% (0 calculation errors) |
| Error Rate    | < 0.1%                      |
| Recovery Time | < 5 minutes                 |

---

## 8. Data Requirements

### 8.1 Data Storage

| Data Type       | Storage    | Retention |
| --------------- | ---------- | --------- |
| User Accounts   | MySQL      | Permanent |
| Transactions    | MySQL      | Permanent |
| Budget Settings | MySQL      | Permanent |
| Session Data    | JWT/Memory | 7 days    |
| Analytics Cache | Memory     | 24 hours  |

### 8.2 Data Backup

| Type          | Frequency  | Retention |
| ------------- | ---------- | --------- |
| Full Backup   | Daily      | 30 days   |
| Incremental   | Hourly     | 7 days    |
| Point-in-time | Continuous | 24 hours  |

---

## 9. Integration Requirements

### 9.1 Current Phase (MVP)

| Integration    | Status      | Note                  |
| -------------- | ----------- | --------------------- |
| Internal APIs  | ✅ Included | REST API architecture |
| MySQL Database | ✅ Included | Via Prisma ORM        |
| Email (Basic)  | ⏳ Optional | For password reset    |

### 9.2 Future Phase (Out of Scope)

| Integration       | Status      | Note                      |
| ----------------- | ----------- | ------------------------- |
| Bank Integration  | ❌ Excluded | Requires licensing        |
| E-Wallet          | ❌ Excluded | API partnership needed    |
| Payment Gateway   | ❌ Excluded | Premium feature potential |
| OAuth (Google/FB) | ❌ Excluded | Complexity for MVP        |
| AI/ML             | ❌ Excluded | Future enhancement        |

---

## 10. Future Roadmap (Post-MVP)

### Phase 2 - Enhanced Features

| Feature                | Description                         | Priority |
| ---------------------- | ----------------------------------- | -------- |
| Recurring Transactions | Auto-input transaksi berulang       | P1       |
| Multi-Currency         | Support mata uang lain              | P2       |
| Data Export            | Export ke CSV/PDF                   | P2       |
| Custom Categories      | User dapat membuat kategori sendiri | P1       |

### Phase 3 - Smart Features

| Feature               | Description                 | Priority |
| --------------------- | --------------------------- | -------- |
| AI Categorization     | Auto-kategorisasi dengan ML | P1       |
| Predictive Analytics  | Prediksi pengeluaran        | P2       |
| Smart Recommendations | Rekomendasi personalized    | P2       |
| Goal Setting          | Financial goals tracking    | P1       |

### Phase 4 - Integration

| Feature             | Description               | Priority |
| ------------------- | ------------------------- | -------- |
| Bank Sync           | Sinkronisasi dengan bank  | P1       |
| E-Wallet            | Connect ke e-wallet       | P2       |
| Investment Tracking | Track portfolio investasi | P3       |
| Multi-User          | Family/Group accounts     | P2       |

---

## 11. Definition of Done

### Feature Level

- [ ] Code implemented and reviewed
- [ ] Unit tests written and passing
- [ ] Integration tests passing
- [ ] Documentation updated
- [ ] UI/UX approved
- [ ] Responsive design verified
- [ ] Accessibility checked
- [ ] Performance benchmarked
- [ ] Security reviewed

### Release Level

- [ ] All P0 features completed
- [ ] Test coverage > 70%
- [ ] No critical bugs
- [ ] Performance targets met
- [ ] Documentation complete
- [ ] Deployment successful
- [ ] Monitoring configured

---

## 12. Appendix

### A. Glossary

| Term          | Definition                              |
| ------------- | --------------------------------------- |
| Income        | Pemasukan/pendapatan user               |
| Expense       | Pengeluaran user                        |
| Balance       | Saldo (Income - Expense)                |
| Budget        | Batas pengeluaran yang ditetapkan       |
| Overbudget    | Kondisi pengeluaran melebihi budget     |
| Savings Mode  | Mode hemat untuk mengontrol pengeluaran |
| Essential     | Pengeluaran yang diperlukan             |
| Non-Essential | Pengeluaran yang dapat dihindari        |

### B. Reference Documents

| Document                                     | Purpose                |
| -------------------------------------------- | ---------------------- |
| [PROJECT_OVERVIEW.md](PROJECT_OVERVIEW.md)   | Executive summary      |
| [USER_PERSONA.md](USER_PERSONA.md)           | Target user profiles   |
| [PAIN_POINTS.md](PAIN_POINTS.md)             | Problems being solved  |
| [USERFLOW.md](USERFLOW.md)                   | User journey maps      |
| [ARCHITECTURE.md](ARCHITECTURE.md)           | Technical architecture |
| [API_SPECIFICATION.md](API_SPECIFICATION.md) | API documentation      |

---

_Document maintained by QashFin Development Team_  
_Last updated: 10 Maret 2026_
