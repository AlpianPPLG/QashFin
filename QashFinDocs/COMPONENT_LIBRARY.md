# 🧩 Component Library - QashFin

**Version**: 1.0  
**Date**: 10 Maret 2026  
**Status**: Planning

---

## 1. Overview

### Component Library Stack

```
Base:        ShadCN UI (Radix Primitives)
Styling:     Tailwind CSS
Icons:       Lucide React
Variants:    class-variance-authority (CVA)
Utilities:   clsx, tailwind-merge
```

### Component Categories

```
UI Components (ShadCN):
├── Button, Input, Select, Textarea
├── Card, Dialog, Sheet
├── Dropdown, Popover, Tooltip
├── Toast, Alert, Badge
└── Form, Label, Checkbox, Switch

Layout Components:
├── Header, Sidebar, Footer
├── Container, Section
└── PageHeader, PageContent

Feature Components:
├── TransactionCard, TransactionList
├── BudgetProgress, BudgetCard
├── StatCard, ChartCard
└── SavingsModeAlert

Common Components:
├── Logo, Avatar, LoadingSpinner
├── EmptyState, ErrorMessage
├── ConfirmDialog, SearchInput
└── DatePicker, AmountInput
```

---

## 2. Base UI Components

### 2.1 Button

```tsx
// components/ui/button.tsx

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8 rounded-md px-3",
        lg: "h-12 rounded-md px-6",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
```

**Usage Examples:**

```tsx
// Primary button
<Button>Simpan</Button>

// Secondary outline
<Button variant="outline">Batal</Button>

// Destructive
<Button variant="destructive">Hapus</Button>

// Ghost with icon
<Button variant="ghost" size="icon">
  <Plus className="h-4 w-4" />
</Button>

// Loading state
<Button disabled>
  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
  Menyimpan...
</Button>
```

---

### 2.2 Card

```tsx
// components/ui/card.tsx

import * as React from "react";
import { cn } from "@/lib/utils";

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-lg border bg-card text-card-foreground shadow-sm",
      className,
    )}
    {...props}
  />
));
Card.displayName = "Card";

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "text-lg font-semibold leading-none tracking-tight",
      className,
    )}
    {...props}
  />
));
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
));
CardContent.displayName = "CardContent";

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0", className)}
    {...props}
  />
));
CardFooter.displayName = "CardFooter";

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
};
```

**Usage Examples:**

```tsx
// Basic card
<Card>
  <CardHeader>
    <CardTitle>Transaksi Terbaru</CardTitle>
    <CardDescription>10 transaksi terakhir</CardDescription>
  </CardHeader>
  <CardContent>
    {/* content */}
  </CardContent>
</Card>

// Interactive card
<Card className="cursor-pointer hover:shadow-md transition-shadow">
  <CardContent className="p-4">
    {/* clickable content */}
  </CardContent>
</Card>
```

---

### 2.3 Input

```tsx
// components/ui/input.tsx

import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";

export { Input };
```

**Usage Examples:**

```tsx
// Basic input
<Input type="text" placeholder="Masukkan nama" />

// With icon
<div className="relative">
  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
  <Input className="pl-10" placeholder="Cari transaksi..." />
</div>

// Error state
<Input
  className="border-destructive focus-visible:ring-destructive"
  aria-invalid="true"
/>
```

---

### 2.4 Select

```tsx
// components/ui/select.tsx

import * as React from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const Select = SelectPrimitive.Root;
const SelectGroup = SelectPrimitive.Group;
const SelectValue = SelectPrimitive.Value;

const SelectTrigger = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Trigger
    ref={ref}
    className={cn(
      "flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
      className,
    )}
    {...props}
  >
    {children}
    <SelectPrimitive.Icon asChild>
      <ChevronDown className="h-4 w-4 opacity-50" />
    </SelectPrimitive.Icon>
  </SelectPrimitive.Trigger>
));

const SelectContent = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content>
>(({ className, children, position = "popper", ...props }, ref) => (
  <SelectPrimitive.Portal>
    <SelectPrimitive.Content
      ref={ref}
      className={cn(
        "relative z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md animate-in fade-in-80",
        position === "popper" && "translate-y-1",
        className,
      )}
      position={position}
      {...props}
    >
      <SelectPrimitive.Viewport className="p-1">
        {children}
      </SelectPrimitive.Viewport>
    </SelectPrimitive.Content>
  </SelectPrimitive.Portal>
));

const SelectItem = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Item
    ref={ref}
    className={cn(
      "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className,
    )}
    {...props}
  >
    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
      <SelectPrimitive.ItemIndicator>
        <Check className="h-4 w-4" />
      </SelectPrimitive.ItemIndicator>
    </span>
    <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
  </SelectPrimitive.Item>
));

export {
  Select,
  SelectGroup,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectItem,
};
```

**Usage Examples:**

```tsx
<Select value={type} onValueChange={setType}>
  <SelectTrigger>
    <SelectValue placeholder="Pilih tipe" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="EXPENSE">Pengeluaran</SelectItem>
    <SelectItem value="INCOME">Pemasukan</SelectItem>
  </SelectContent>
</Select>
```

---

### 2.5 Dialog (Modal)

```tsx
// components/ui/dialog.tsx

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

const Dialog = DialogPrimitive.Root;
const DialogTrigger = DialogPrimitive.Trigger;
const DialogPortal = DialogPrimitive.Portal;
const DialogClose = DialogPrimitive.Close;

const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      "fixed inset-0 z-50 bg-black/50 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className,
    )}
    {...props}
  />
));

const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <DialogPortal>
    <DialogOverlay />
    <DialogPrimitive.Content
      ref={ref}
      className={cn(
        "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg",
        className,
      )}
      {...props}
    >
      {children}
      <DialogPrimitive.Close className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
        <X className="h-4 w-4" />
        <span className="sr-only">Close</span>
      </DialogPrimitive.Close>
    </DialogPrimitive.Content>
  </DialogPortal>
));

const DialogHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      className,
    )}
    {...props}
  />
);

const DialogFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      className,
    )}
    {...props}
  />
);

const DialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn(
      "text-lg font-semibold leading-none tracking-tight",
      className,
    )}
    {...props}
  />
));

const DialogDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
));

export {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogClose,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
};
```

**Usage Examples:**

```tsx
<Dialog open={isOpen} onOpenChange={setIsOpen}>
  <DialogTrigger asChild>
    <Button>Tambah Transaksi</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Transaksi Baru</DialogTitle>
      <DialogDescription>
        Catat pengeluaran atau pemasukan baru
      </DialogDescription>
    </DialogHeader>
    <TransactionForm onSubmit={handleSubmit} />
    <DialogFooter>
      <Button variant="outline" onClick={() => setIsOpen(false)}>
        Batal
      </Button>
      <Button type="submit">Simpan</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

---

### 2.6 Toast (Notification)

```tsx
// components/ui/toast.tsx

import * as React from "react";
import * as ToastPrimitives from "@radix-ui/react-toast";
import { cva, type VariantProps } from "class-variance-authority";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

const ToastProvider = ToastPrimitives.Provider;

const ToastViewport = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Viewport>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Viewport>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Viewport
    ref={ref}
    className={cn(
      "fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]",
      className,
    )}
    {...props}
  />
));

const toastVariants = cva(
  "group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full",
  {
    variants: {
      variant: {
        default: "border bg-background text-foreground",
        success: "border-green-500 bg-green-50 text-green-900",
        destructive:
          "destructive group border-destructive bg-destructive text-destructive-foreground",
        warning: "border-yellow-500 bg-yellow-50 text-yellow-900",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

const Toast = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Root> &
    VariantProps<typeof toastVariants>
>(({ className, variant, ...props }, ref) => {
  return (
    <ToastPrimitives.Root
      ref={ref}
      className={cn(toastVariants({ variant }), className)}
      {...props}
    />
  );
});

// ... (ToastTitle, ToastDescription, ToastClose, ToastAction)

export {
  ToastProvider,
  ToastViewport,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastClose,
  ToastAction,
};
```

**Usage Examples:**

```tsx
// Using toast hook
const { toast } = useToast();

// Success toast
toast({
  variant: "success",
  title: "Berhasil!",
  description: "Transaksi berhasil disimpan",
});

// Error toast
toast({
  variant: "destructive",
  title: "Gagal!",
  description: "Terjadi kesalahan saat menyimpan",
});

// Warning toast
toast({
  variant: "warning",
  title: "Perhatian!",
  description: "Budget makanan hampir habis (85%)",
});
```

---

## 3. Layout Components

### 3.1 Sidebar

```tsx
// components/layout/Sidebar.tsx

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/common/Logo";
import {
  LayoutDashboard,
  ArrowLeftRight,
  Wallet,
  PieChart,
  Settings,
  LogOut,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/transactions", label: "Transaksi", icon: ArrowLeftRight },
  { href: "/budgets", label: "Budget", icon: Wallet },
  { href: "/analytics", label: "Analitik", icon: PieChart },
  { href: "/settings", label: "Pengaturan", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { logout } = useAuth();

  return (
    <aside className="hidden lg:flex flex-col w-64 bg-white border-r">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b">
        <Logo />
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-gray-600 hover:bg-gray-100",
              )}
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t">
        <button
          onClick={logout}
          className="flex items-center gap-3 w-full px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
        >
          <LogOut className="h-5 w-5" />
          Keluar
        </button>
      </div>
    </aside>
  );
}
```

---

### 3.2 Header

```tsx
// components/layout/Header.tsx

"use client";

import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Bell, Menu, User, Settings, LogOut } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-6">
      {/* Mobile menu button */}
      <Button variant="ghost" size="icon" className="lg:hidden">
        <Menu className="h-5 w-5" />
      </Button>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Right actions */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500" />
        </Button>

        {/* User menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarFallback>{user?.name?.charAt(0) || "U"}</AvatarFallback>
              </Avatar>
              <span className="hidden sm:inline">{user?.name}</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              Profil
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="mr-2 h-4 w-4" />
              Pengaturan
            </DropdownMenuItem>
            <DropdownMenuItem onClick={logout}>
              <LogOut className="mr-2 h-4 w-4" />
              Keluar
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
```

---

## 4. Feature Components

### 4.1 StatCard

```tsx
// components/common/StatCard.tsx

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  variant?: "default" | "success" | "danger" | "warning";
}

const variantStyles = {
  default: "bg-primary/10 text-primary",
  success: "bg-green-100 text-green-600",
  danger: "bg-red-100 text-red-600",
  warning: "bg-yellow-100 text-yellow-600",
};

export function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  variant = "default",
}: StatCardProps) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-2xl font-bold mt-1">{value}</p>
            {subtitle && (
              <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
            )}
            {trend && (
              <p
                className={cn(
                  "text-xs mt-1",
                  trend.isPositive ? "text-green-600" : "text-red-600",
                )}
              >
                {trend.isPositive ? "+" : ""}
                {trend.value}% dari bulan lalu
              </p>
            )}
          </div>
          <div className={cn("p-3 rounded-full", variantStyles[variant])}>
            <Icon className="h-6 w-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
```

**Usage:**

```tsx
<StatCard
  title="Total Pemasukan"
  value="Rp 8.500.000"
  subtitle="Bulan ini"
  icon={TrendingUp}
  variant="success"
  trend={{ value: 12, isPositive: true }}
/>
```

---

### 4.2 TransactionCard

```tsx
// features/transaction/components/TransactionCard.tsx

import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency, formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Transaction } from "../types/transaction.types";

interface TransactionCardProps {
  transaction: Transaction;
  onClick?: () => void;
}

export function TransactionCard({
  transaction,
  onClick,
}: TransactionCardProps) {
  const isExpense = transaction.type === "EXPENSE";

  return (
    <Card
      className={cn(
        "cursor-pointer hover:shadow-md transition-all",
        onClick && "hover:scale-[1.01]",
      )}
      onClick={onClick}
    >
      <CardContent className="p-4 flex items-center gap-4">
        {/* Category Icon */}
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center text-xl"
          style={{ backgroundColor: `${transaction.category.color}20` }}
        >
          {transaction.category.icon}
        </div>

        {/* Details */}
        <div className="flex-1 min-w-0">
          <p className="font-medium truncate">{transaction.category.name}</p>
          {transaction.description && (
            <p className="text-sm text-muted-foreground truncate">
              {transaction.description}
            </p>
          )}
          <p className="text-xs text-muted-foreground">
            {formatDate(transaction.date)}
          </p>
        </div>

        {/* Amount */}
        <p
          className={cn(
            "text-lg font-semibold font-mono",
            isExpense ? "text-red-500" : "text-green-500",
          )}
        >
          {isExpense ? "-" : "+"}
          {formatCurrency(transaction.amount)}
        </p>
      </CardContent>
    </Card>
  );
}
```

---

### 4.3 BudgetProgress

```tsx
// features/budget/components/BudgetProgress.tsx

import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { formatCurrency } from "@/lib/format";

interface BudgetProgressProps {
  category: {
    name: string;
    icon: string;
    color: string;
  };
  spent: number;
  limit: number;
  warningAt?: number;
}

export function BudgetProgress({
  category,
  spent,
  limit,
  warningAt = 80,
}: BudgetProgressProps) {
  const percentage = Math.min((spent / limit) * 100, 100);
  const remaining = limit - spent;
  const isOverBudget = spent > limit;
  const isWarning = percentage >= warningAt && !isOverBudget;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-lg">{category.icon}</span>
          <span className="font-medium">{category.name}</span>
        </div>
        <span
          className={cn(
            "text-sm font-mono",
            isOverBudget && "text-red-500",
            isWarning && "text-yellow-600",
          )}
        >
          {formatCurrency(spent)} / {formatCurrency(limit)}
        </span>
      </div>

      <Progress
        value={percentage}
        className={cn(
          "h-2",
          isOverBudget && "[&>div]:bg-red-500",
          isWarning && "[&>div]:bg-yellow-500",
        )}
      />

      <p
        className={cn(
          "text-xs",
          isOverBudget ? "text-red-500" : "text-muted-foreground",
        )}
      >
        {isOverBudget
          ? `Melebihi budget ${formatCurrency(Math.abs(remaining))}`
          : `Sisa ${formatCurrency(remaining)}`}
      </p>
    </div>
  );
}
```

---

### 4.4 SavingsModeAlert

```tsx
// features/savings-mode/components/SavingsModeAlert.tsx

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Shield } from "lucide-react";
import { formatCurrency } from "@/lib/format";

interface SavingsModeAlertProps {
  isActive: boolean;
  dailyAllowance: number;
  onDeactivate?: () => void;
}

export function SavingsModeAlert({
  isActive,
  dailyAllowance,
  onDeactivate,
}: SavingsModeAlertProps) {
  if (!isActive) return null;

  return (
    <Alert className="bg-amber-50 border-amber-200">
      <Shield className="h-5 w-5 text-amber-600" />
      <AlertTitle className="text-amber-800">Mode Hemat Aktif</AlertTitle>
      <AlertDescription className="text-amber-700">
        <p className="mb-2">
          Untuk menjaga keuanganmu tetap aman, batas pengeluaran harian adalah{" "}
          <strong>{formatCurrency(dailyAllowance)}</strong>
        </p>
        <ul className="text-sm list-disc list-inside mb-3 space-y-1">
          <li>Fokus pada pengeluaran esensial</li>
          <li>Hindari pembelian impulsif</li>
          <li>Catat semua pengeluaran</li>
        </ul>
        {onDeactivate && (
          <Button
            variant="outline"
            size="sm"
            onClick={onDeactivate}
            className="border-amber-300 text-amber-700 hover:bg-amber-100"
          >
            <AlertTriangle className="mr-2 h-4 w-4" />
            Matikan Mode Hemat
          </Button>
        )}
      </AlertDescription>
    </Alert>
  );
}
```

---

## 5. Common Components

### 5.1 LoadingSpinner

```tsx
// components/common/LoadingSpinner.tsx

import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizes = {
  sm: "h-4 w-4",
  md: "h-6 w-6",
  lg: "h-10 w-10",
};

export function LoadingSpinner({
  size = "md",
  className,
}: LoadingSpinnerProps) {
  return (
    <Loader2
      className={cn("animate-spin text-primary", sizes[size], className)}
    />
  );
}
```

---

### 5.2 EmptyState

```tsx
// components/common/EmptyState.tsx

import { Button } from "@/components/ui/button";
import { LucideIcon, Inbox } from "lucide-react";

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
        <Icon className="h-8 w-8 text-gray-400" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      {description && (
        <p className="text-sm text-muted-foreground mt-1 max-w-sm">
          {description}
        </p>
      )}
      {action && (
        <Button onClick={action.onClick} className="mt-4">
          {action.label}
        </Button>
      )}
    </div>
  );
}
```

**Usage:**

```tsx
<EmptyState
  icon={ArrowLeftRight}
  title="Belum ada transaksi"
  description="Mulai catat pengeluaran dan pemasukan Anda"
  action={{
    label: "Tambah Transaksi",
    onClick: () => setIsOpen(true),
  }}
/>
```

---

### 5.3 ConfirmDialog

```tsx
// components/common/ConfirmDialog.tsx

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  destructive?: boolean;
}

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = "Konfirmasi",
  cancelLabel = "Batal",
  onConfirm,
  destructive = false,
}: ConfirmDialogProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{cancelLabel}</AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            className={
              destructive ? "bg-destructive hover:bg-destructive/90" : ""
            }
          >
            {confirmLabel}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
```

**Usage:**

```tsx
<ConfirmDialog
  open={isConfirmOpen}
  onOpenChange={setIsConfirmOpen}
  title="Hapus Transaksi?"
  description="Transaksi yang dihapus tidak dapat dikembalikan."
  confirmLabel="Hapus"
  onConfirm={handleDelete}
  destructive
/>
```

---

### 5.4 AmountInput

```tsx
// components/common/AmountInput.tsx

"use client";

import { forwardRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { formatNumber, parseNumber } from "@/lib/format";
import { cn } from "@/lib/utils";

interface AmountInputProps {
  value?: number;
  onChange?: (value: number) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}

export const AmountInput = forwardRef<HTMLInputElement, AmountInputProps>(
  ({ value, onChange, placeholder = "0", className, disabled }, ref) => {
    const [displayValue, setDisplayValue] = useState(
      value ? formatNumber(value) : "",
    );

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const raw = e.target.value.replace(/[^0-9]/g, "");
      const numValue = parseInt(raw || "0", 10);

      setDisplayValue(raw ? formatNumber(numValue) : "");
      onChange?.(numValue);
    };

    return (
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
          Rp
        </span>
        <Input
          ref={ref}
          type="text"
          inputMode="numeric"
          value={displayValue}
          onChange={handleChange}
          placeholder={placeholder}
          className={cn("pl-10 font-mono", className)}
          disabled={disabled}
        />
      </div>
    );
  },
);

AmountInput.displayName = "AmountInput";
```

---

## 6. Component Patterns

### 6.1 Composition Pattern

```tsx
// Use compound components for flexibility
<Card>
  <Card.Header>
    <Card.Title>Title</Card.Title>
  </Card.Header>
  <Card.Content>Content</Card.Content>
  <Card.Footer>Footer</Card.Footer>
</Card>
```

### 6.2 Render Props Pattern

```tsx
// For flexible rendering
<DataList
  data={transactions}
  renderItem={(item) => <TransactionCard transaction={item} />}
  renderEmpty={() => <EmptyState title="No data" />}
/>
```

### 6.3 Controlled/Uncontrolled Pattern

```tsx
// Support both patterns
<Select
  value={value} // Controlled
  onValueChange={onChange} // Callback
  defaultValue="EXPENSE" // Uncontrolled default
/>
```

---

## 7. Accessibility Checklist

| Component  | Requirements                                  |
| ---------- | --------------------------------------------- |
| **Button** | `aria-label` for icon-only, disabled state    |
| **Input**  | `aria-invalid`, `aria-describedby` for errors |
| **Modal**  | Focus trap, escape to close, aria labels      |
| **Toast**  | `role="alert"`, `aria-live="polite"`          |
| **Select** | Keyboard navigation, proper labeling          |
| **Card**   | Semantic heading levels                       |

---

_Dokumen ini adalah bagian dari dokumentasi QashFin Project._
