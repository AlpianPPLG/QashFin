# 🎨 UI/UX Guidelines - QashFin

**Version**: 1.0  
**Date**: 10 Maret 2026  
**Status**: Planning

---

## 1. Design Philosophy

### Core Principles

```
┌─────────────────────────────────────────────────────────┐
│                    QashFin Design DNA                   │
├─────────────────────────────────────────────────────────┤
│  MINIMALISM    │  Less is more, focus on essentials    │
│  CLARITY       │  Clear visual hierarchy               │
│  ELEGANCE      │  Refined, sophisticated aesthetics    │
│  MODERNITY     │  Contemporary design patterns         │
│  EMPATHY       │  User emotion-aware design            │
└─────────────────────────────────────────────────────────┘
```

### Design Goals

1. **Reduce Cognitive Load** - Minimize mental effort required
2. **Build Trust** - Strong visual hierarchy for financial data
3. **Encourage Action** - Clear CTAs and intuitive flows
4. **Emotional Design** - Positive reinforcement for good habits
5. **Accessibility** - Inclusive design for all users

---

## 2. Color System

### 2.1 Primary Palette

```css
/* Primary - Trust & Professionalism */
--primary-50: #f0f9ff;
--primary-100: #e0f2fe;
--primary-200: #bae6fd;
--primary-300: #7dd3fc;
--primary-400: #38bdf8;
--primary-500: #0ea5e9; /* Main */
--primary-600: #0284c7;
--primary-700: #0369a1;
--primary-800: #075985;
--primary-900: #0c4a6e;
```

### 2.2 Semantic Colors

```css
/* Success - Income, Positive */
--success-50: #f0fdf4;
--success-100: #dcfce7;
--success-500: #22c55e; /* Income indicator */
--success-600: #16a34a;
--success-700: #15803d;

/* Danger - Expense, Alert */
--danger-50: #fef2f2;
--danger-100: #fee2e2;
--danger-500: #ef4444; /* Expense indicator */
--danger-600: #dc2626;
--danger-700: #b91c1c;

/* Warning - Caution, Overbudget */
--warning-50: #fffbeb;
--warning-100: #fef3c7;
--warning-500: #f59e0b; /* Warning indicator */
--warning-600: #d97706;
--warning-700: #b45309;

/* Info - Informational */
--info-500: #3b82f6;
```

### 2.3 Neutral Palette

```css
/* Gray Scale */
--gray-50: #fafafa; /* Background light */
--gray-100: #f4f4f5; /* Card background */
--gray-200: #e4e4e7; /* Border light */
--gray-300: #d4d4d8; /* Border */
--gray-400: #a1a1aa; /* Placeholder */
--gray-500: #71717a; /* Secondary text */
--gray-600: #52525b; /* Body text */
--gray-700: #3f3f46; /* Heading */
--gray-800: #27272a; /* Primary text */
--gray-900: #18181b; /* Darkest */
```

### 2.4 Category Color Tokens

```css
/* Category Colors */
--category-food: #f97316; /* Orange */
--category-transport: #3b82f6; /* Blue */
--category-shopping: #ec4899; /* Pink */
--category-bills: #8b5cf6; /* Purple */
--category-entertainment: #06b6d4; /* Cyan */
--category-health: #22c55e; /* Green */
--category-education: #eab308; /* Yellow */
--category-other: #6b7280; /* Gray */
```

### 2.5 Color Usage Guidelines

| Usage               | Color      | Token           |
| ------------------- | ---------- | --------------- |
| **Income amount**   | Green      | `--success-500` |
| **Expense amount**  | Red        | `--danger-500`  |
| **Primary button**  | Primary    | `--primary-500` |
| **Warning badge**   | Orange     | `--warning-500` |
| **Savings Mode**    | Amber      | `--warning-400` |
| **Background**      | Light gray | `--gray-50`     |
| **Card background** | White      | `#ffffff`       |
| **Border**          | Light gray | `--gray-200`    |

---

## 3. Typography

### 3.1 Font Stack

```css
/* Primary Font - Clean, Modern */
--font-sans:
  "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;

/* Numeric Font - Tabular for amounts */
--font-mono: "JetBrains Mono", "Fira Code", monospace;
```

### 3.2 Type Scale

```css
/* Size Scale - Based on 1rem = 16px */
--text-xs: 0.75rem; /* 12px */
--text-sm: 0.875rem; /* 14px */
--text-base: 1rem; /* 16px */
--text-lg: 1.125rem; /* 18px */
--text-xl: 1.25rem; /* 20px */
--text-2xl: 1.5rem; /* 24px */
--text-3xl: 1.875rem; /* 30px */
--text-4xl: 2.25rem; /* 36px */

/* Line Heights */
--leading-tight: 1.25;
--leading-normal: 1.5;
--leading-relaxed: 1.625;

/* Font Weights */
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;
```

### 3.3 Typography Hierarchy

| Element     | Size     | Weight   | Line Height | Usage           |
| ----------- | -------- | -------- | ----------- | --------------- |
| **H1**      | 2.25rem  | Bold     | 1.25        | Page title      |
| **H2**      | 1.5rem   | Semibold | 1.25        | Section heading |
| **H3**      | 1.25rem  | Semibold | 1.375       | Card title      |
| **H4**      | 1.125rem | Medium   | 1.375       | Subsection      |
| **Body**    | 1rem     | Normal   | 1.5         | Body text       |
| **Small**   | 0.875rem | Normal   | 1.5         | Secondary text  |
| **Caption** | 0.75rem  | Normal   | 1.5         | Labels, hints   |
| **Amount**  | 1.25rem  | Semibold | 1.25        | Money display   |

### 3.4 Typography Examples

```tsx
// Page title
<h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>

// Section heading
<h2 className="text-xl font-semibold text-gray-800">Ringkasan Bulan Ini</h2>

// Card title
<h3 className="text-lg font-semibold text-gray-800">Pengeluaran</h3>

// Body text
<p className="text-base text-gray-600">Kelola keuangan Anda dengan mudah</p>

// Amount display
<span className="text-xl font-semibold font-mono text-red-500">-Rp 1.250.000</span>

// Caption/hint
<span className="text-xs text-gray-500">Terakhir diperbarui: hari ini</span>
```

---

## 4. Spacing System

### 4.1 Spacing Scale

```css
/* Base: 4px */
--space-0: 0; /* 0px */
--space-0.5: 0.125rem; /* 2px */
--space-1: 0.25rem; /* 4px */
--space-2: 0.5rem; /* 8px */
--space-3: 0.75rem; /* 12px */
--space-4: 1rem; /* 16px */
--space-5: 1.25rem; /* 20px */
--space-6: 1.5rem; /* 24px */
--space-8: 2rem; /* 32px */
--space-10: 2.5rem; /* 40px */
--space-12: 3rem; /* 48px */
--space-16: 4rem; /* 64px */
```

### 4.2 Spacing Usage

| Context                | Value   | Usage            |
| ---------------------- | ------- | ---------------- |
| **Component internal** | 8-16px  | Between elements |
| **Card padding**       | 16-24px | Internal padding |
| **Section spacing**    | 24-32px | Between sections |
| **Page padding**       | 24px    | Page container   |
| **Grid gap**           | 16-24px | Card grids       |

### 4.3 Layout Spacing

```
┌──────────────────────────────────────────────────────────┐
│ Page Container (px-6 = 24px)                             │
│ ┌──────────────────────────────────────────────────────┐ │
│ │ Section Title (mb-6 = 24px)                          │ │
│ └──────────────────────────────────────────────────────┘ │
│                                                          │
│ ┌────────────────────┐ ┌────────────────────┐           │
│ │ Card (p-4 = 16px)  │ │ Card (p-4 = 16px)  │  gap-4    │
│ │                    │ │                    │  = 16px   │
│ │ Content            │ │ Content            │           │
│ └────────────────────┘ └────────────────────┘           │
│                                                          │
│ (mt-8 = 32px)                                           │
│ ┌──────────────────────────────────────────────────────┐ │
│ │ Next Section                                         │ │
│ └──────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────┘
```

---

## 5. Border & Radius

### 5.1 Border Radius Scale

```css
--radius-none: 0;
--radius-sm: 0.125rem; /* 2px */
--radius-md: 0.375rem; /* 6px - default */
--radius-lg: 0.5rem; /* 8px - cards */
--radius-xl: 0.75rem; /* 12px - modals */
--radius-2xl: 1rem; /* 16px - large cards */
--radius-full: 9999px; /* Pills, avatars */
```

### 5.2 Border Usage

| Element      | Radius    | Border       |
| ------------ | --------- | ------------ |
| **Button**   | 6px (md)  | none         |
| **Input**    | 6px (md)  | 1px gray-300 |
| **Card**     | 8px (lg)  | 1px gray-200 |
| **Modal**    | 12px (xl) | none         |
| **Avatar**   | full      | none         |
| **Badge**    | full      | none         |
| **Chip/Tag** | full      | none         |

---

## 6. Shadow System

### 6.1 Shadow Scale

```css
--shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
--shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
--shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
--shadow-xl:
  0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
```

### 6.2 Shadow Usage

| Element            | Shadow | State       |
| ------------------ | ------ | ----------- |
| **Card (default)** | sm     | Static      |
| **Card (hover)**   | md     | Interactive |
| **Dropdown**       | lg     | Floating    |
| **Modal**          | xl     | Overlay     |
| **Button**         | none   | Default     |

---

## 7. Iconography

### 7.1 Icon Library

```
Primary: Lucide React
Size Scale:
- Small:  16px (icon-sm)
- Medium: 20px (icon-md) - default
- Large:  24px (icon-lg)
- XLarge: 32px (icon-xl) - empty states
```

### 7.2 Common Icons

| Action       | Icon         | Usage             |
| ------------ | ------------ | ----------------- |
| **Add**      | Plus         | New item          |
| **Edit**     | Pencil       | Edit item         |
| **Delete**   | Trash2       | Remove item       |
| **Close**    | X            | Close modal       |
| **Search**   | Search       | Search input      |
| **Filter**   | Filter       | Filter controls   |
| **Settings** | Settings     | Settings page     |
| **User**     | User         | Profile           |
| **Logout**   | LogOut       | Sign out          |
| **Income**   | TrendingUp   | Income indicator  |
| **Expense**  | TrendingDown | Expense indicator |
| **Wallet**   | Wallet       | Balance           |
| **Calendar** | Calendar     | Date picker       |
| **Alert**    | AlertCircle  | Warning           |
| **Check**    | Check        | Success           |

### 7.3 Category Icons

```
🍔 Makanan        🚗 Transportasi
🛒 Belanja        💡 Tagihan
🎮 Hiburan        💊 Kesehatan
📚 Pendidikan     💰 Tabungan
💸 Pengeluaran    💵 Pemasukan
📦 Lainnya
```

---

## 8. Component Patterns

### 8.1 Button Variants

```
Primary:     Solid primary color, white text
Secondary:   Outline with primary border
Ghost:       No background, text only
Destructive: Red solid, for dangerous actions
Link:        Underlined text, no background

Sizes:
sm:  h-8, px-3, text-sm
md:  h-10, px-4, text-sm (default)
lg:  h-12, px-6, text-base
```

### 8.2 Input States

```css
/* Default */
border: 1px solid var(--gray-300);
background: white;

/* Focus */
border: 2px solid var(--primary-500);
ring: 2px var(--primary-200);

/* Error */
border: 1px solid var(--danger-500);
background: var(--danger-50);

/* Disabled */
background: var(--gray-100);
opacity: 0.5;
cursor: not-allowed;
```

### 8.3 Card Patterns

```
Standard Card:
- Background: white
- Border: 1px gray-200
- Radius: 8px (lg)
- Padding: 16-24px
- Shadow: sm (default), md (hover)

Stat Card:
- Background: gradient or solid color
- Text: white
- Icon: large, semi-transparent

Interactive Card:
- Cursor: pointer
- Hover: shadow-md, slight scale
- Focus: ring-2 primary
```

---

## 9. Motion & Animation

### 9.1 Transition Tokens

```css
/* Duration */
--duration-fast: 150ms;
--duration-normal: 200ms;
--duration-slow: 300ms;

/* Easing */
--ease-in: cubic-bezier(0.4, 0, 1, 1);
--ease-out: cubic-bezier(0, 0, 0.2, 1);
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
```

### 9.2 Common Animations

```css
/* Fade In */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

/* Slide Up */
@keyframes slideUp {
  from {
    transform: translateY(10px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

/* Scale In */
@keyframes scaleIn {
  from {
    transform: scale(0.95);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

/* Pulse (for notifications) */
@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}
```

### 9.3 Animation Usage

| Element          | Animation      | Duration   |
| ---------------- | -------------- | ---------- |
| **Modal**        | scaleIn        | 200ms      |
| **Dropdown**     | slideUp        | 150ms      |
| **Toast**        | slideUp        | 200ms      |
| **Card hover**   | scale + shadow | 150ms      |
| **Button hover** | background     | 150ms      |
| **Loading**      | pulse          | continuous |

---

## 10. Layout Patterns

### 10.1 Page Layout

```
┌────────────────────────────────────────────────────────────┐
│ ┌──────────┐ ┌─────────────────────────────────────────┐   │
│ │ Sidebar  │ │ Header (h-16)                           │   │
│ │ (w-64)   │ ├─────────────────────────────────────────┤   │
│ │          │ │                                         │   │
│ │ Logo     │ │ Content Area                            │   │
│ │ Nav      │ │ (p-6, overflow-auto)                    │   │
│ │          │ │                                         │   │
│ │          │ │                                         │   │
│ │          │ │                                         │   │
│ │          │ │                                         │   │
│ └──────────┘ └─────────────────────────────────────────┘   │
└────────────────────────────────────────────────────────────┘
```

### 10.2 Dashboard Grid

```
Desktop (xl):  4 columns
Tablet (md):   2 columns
Mobile (sm):   1 column

┌─────────────────────────────────────────────────────────┐
│ Stat Card    │ Stat Card    │ Stat Card    │ Stat Card  │
├─────────────────────────────────────────────────────────┤
│ Chart (2 cols)               │ Recent Transactions      │
│                              │ (1 col)                  │
├─────────────────────────────────────────────────────────┤
│ Budget Overview (full width)                            │
└─────────────────────────────────────────────────────────┘
```

### 10.3 Responsive Breakpoints

```css
/* Mobile First */
sm:  640px   /* Mobile landscape */
md:  768px   /* Tablet */
lg:  1024px  /* Desktop */
xl:  1280px  /* Large desktop */
2xl: 1536px  /* Extra large */
```

---

## 11. Data Visualization

### 11.1 Chart Colors

```css
/* Chart Palette - Distinct, Accessible */
--chart-1: #0ea5e9; /* Primary blue */
--chart-2: #22c55e; /* Green */
--chart-3: #f59e0b; /* Amber */
--chart-4: #ec4899; /* Pink */
--chart-5: #8b5cf6; /* Purple */
--chart-6: #06b6d4; /* Cyan */
--chart-7: #f97316; /* Orange */
--chart-8: #64748b; /* Gray */
```

### 11.2 Chart Guidelines

| Chart Type    | Use Case           |
| ------------- | ------------------ |
| **Pie/Donut** | Category breakdown |
| **Bar**       | Monthly comparison |
| **Line**      | Trend over time    |
| **Area**      | Cumulative totals  |
| **Progress**  | Budget usage       |

### 11.3 Number Formatting

```
Currency:    Rp 1.250.000
Percentage:  85%
Large Number: 1,5jt (abbreviated)
Date:        10 Mar 2026
Time:        14:30
```

---

## 12. Empty States & Feedback

### 12.1 Empty State Design

```
┌─────────────────────────────────────────┐
│                                         │
│           [Illustration]                │
│                                         │
│    Belum ada transaksi bulan ini        │  <- Title (H3)
│                                         │
│    Mulai catat pengeluaran dan          │  <- Description
│    pemasukan Anda                       │
│                                         │
│         [+ Tambah Transaksi]            │  <- CTA Button
│                                         │
└─────────────────────────────────────────┘
```

### 12.2 Loading States

```
Skeleton:     Gray animated blocks
Spinner:      Primary color spinner
Progress:     Linear progress bar
Placeholder:  Blurred or grayed content
```

### 12.3 Error States

```
Form Error:   Red border + error message below field
Toast:        Red toast notification (auto dismiss)
Inline:       Red alert box with retry button
Full Page:    Error illustration + message + retry
```

---

## 13. Accessibility Guidelines

### 13.1 WCAG Requirements

- **Color Contrast**: Minimum 4.5:1 for text
- **Focus Visible**: Clear focus indicators
- **Touch Target**: Minimum 44x44px
- **Label**: All inputs must have labels
- **Alt Text**: All images need descriptions

### 13.2 Keyboard Navigation

```
Tab:         Move focus forward
Shift+Tab:   Move focus backward
Enter:       Activate button/link
Space:       Toggle checkbox/switch
Escape:      Close modal/dropdown
Arrow Keys:  Navigate within lists
```

### 13.3 Screen Reader Support

```tsx
// Proper labeling
<button aria-label="Tambah transaksi baru">
  <Plus className="h-5 w-5" />
</button>

// Hidden helper text
<span className="sr-only">Total pengeluaran: 1 juta 250 ribu rupiah</span>

// Live regions for updates
<div aria-live="polite" aria-atomic="true">
  {notification}
</div>
```

---

## 14. Brand Elements

### 14.1 Logo

```
Primary Logo:   Full name "QashFin"
Icon Logo:      "Q" monogram
Color:          Primary-500 (#0ea5e9)
Size:           Min 32px height
Clear Space:    1x logo height around
```

### 14.2 Voice & Tone

```
Friendly:       Approachable, not formal
Supportive:     Encouraging, positive
Clear:          Simple language, no jargon
Empathetic:     Understanding user struggles
```

### 14.3 Copy Examples

```
✓ Good:
"Wah, kamu hampir melewati budget makanan!"
"Aman! Pengeluaran hari ini masih di bawah limit"
"Yuk catat transaksimu hari ini"

✗ Avoid:
"Warning: Budget exceeded"
"Error: Invalid transaction"
"You must enter valid data"
```

---

## 15. Design Tokens Summary

### Tailwind Config

```typescript
// tailwind.config.ts
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f0f9ff",
          // ... full scale
          500: "#0ea5e9",
        },
        success: {
          500: "#22c55e",
        },
        danger: {
          500: "#ef4444",
        },
        warning: {
          500: "#f59e0b",
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      borderRadius: {
        lg: "0.5rem",
        xl: "0.75rem",
        "2xl": "1rem",
      },
    },
  },
};
```

---

_Dokumen ini adalah bagian dari dokumentasi QashFin Project._
