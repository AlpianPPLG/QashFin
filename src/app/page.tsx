import Link from "next/link";
import {
  Wallet,
  PiggyBank,
  TrendingUp,
  Shield,
  Bell,
  BarChart3,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
        <div className="container flex h-16 items-center justify-between mx-auto px-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold text-primary">💰 QashFin</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Fitur
            </Link>
            <Link href="#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Cara Kerja
            </Link>
            <Link href="#benefits" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Keuntungan
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost">Masuk</Button>
            </Link>
            <Link href="/register">
              <Button>Daftar Gratis</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-linear-to-br from-sky-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
              🚀 Mulai kelola keuangan dengan lebih baik
            </span>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-gray-900 dark:text-white">
              Kontrolkan <span className="text-primary">Keuangan</span> Pribadimu dengan Mudah
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              QashFin membantu kamu mencatat pemasukan & pengeluaran, mengatur budget, dan aktifkan Mode Hemat saat kondisi keuangan kritis.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/register">
                <Button size="lg" className="w-full sm:w-auto">
                  Mulai Gratis
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="#features">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  Pelajari Fitur
                </Button>
              </Link>
            </div>
          </div>

          {/* Hero Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-primary">100%</p>
              <p className="text-sm text-muted-foreground mt-1">Gratis</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-primary">Real-time</p>
              <p className="text-sm text-muted-foreground mt-1">Saldo Update</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-primary">Smart</p>
              <p className="text-sm text-muted-foreground mt-1">Budget Alert</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-primary">Auto</p>
              <p className="text-sm text-muted-foreground mt-1">Mode Hemat</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              Fitur yang Membantu Kamu
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              QashFin dilengkapi fitur-fitur yang dirancang untuk membantu kamu mengelola keuangan dengan lebih efektif
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-6 rounded-xl border bg-card hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Wallet className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Pencatatan Real-Time</h3>
              <p className="text-muted-foreground">
                Catat pemasukan dan pengeluaran dengan mudah. Saldo terupdate otomatis setiap transaksi.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-xl border bg-card hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center mb-4">
                <PiggyBank className="h-6 w-6 text-green-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Budget per Kategori</h3>
              <p className="text-muted-foreground">
                Atur batas pengeluaran untuk setiap kategori dan pantau penggunaannya.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-xl border bg-card hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-orange-500/10 rounded-lg flex items-center justify-center mb-4">
                <Bell className="h-6 w-6 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Overbudget Alert</h3>
              <p className="text-muted-foreground">
                Dapatkan peringatan saat pengeluaran mendekati atau melebihi budget yang ditetapkan.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-6 rounded-xl border bg-card hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-amber-500/10 rounded-lg flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-amber-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Mode Hemat Otomatis</h3>
              <p className="text-muted-foreground">
                Aktifkan Mode Hemat otomatis saat kondisi keuangan kritis untuk mengontrol spending.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-6 rounded-xl border bg-card hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="h-6 w-6 text-purple-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Analisis Keuangan</h3>
              <p className="text-muted-foreground">
                Lihat analisis dan visualisasi pola pengeluaran untuk insight yang lebih baik.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-6 rounded-xl border bg-card hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-rose-500/10 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6 text-rose-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Target Keuangan</h3>
              <p className="text-muted-foreground">
                Tetapkan dan pantau progress target tabungan atau tujuan finansial.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              Cara Kerja QashFin
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Mulai kelola keuanganmu dalam 3 langkah mudah
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {/* Step 1 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold mb-2">Daftar Akun</h3>
              <p className="text-muted-foreground">
                Buat akun gratis dan setup profil keuanganmu termasuk income bulanan.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold mb-2">Catat Transaksi</h3>
              <p className="text-muted-foreground">
                Input pemasukan dan pengeluaran. Sistem akan menghitung saldo otomatis.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold mb-2">Pantau & Kontrol</h3>
              <p className="text-muted-foreground">
                Lihat dashboard, atur budget, dan biarkan Mode Hemat jaga keuanganmu.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Kenapa Harus QashFin?
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-green-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold">Gratis Selamanya</h4>
                    <p className="text-muted-foreground">Semua fitur dapat diakses tanpa biaya apapun.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-green-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold">Simpel & Intuitif</h4>
                    <p className="text-muted-foreground">Interface yang mudah dipahami tanpa learning curve tinggi.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-green-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold">Behavioral Nudging</h4>
                    <p className="text-muted-foreground">Sistem yang mendorong kebiasaan keuangan positif.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-green-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold">Data Aman</h4>
                    <p className="text-muted-foreground">Keamanan data finansialmu adalah prioritas utama.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-linear-to-br from-primary/5 to-primary/10 p-8 rounded-2xl">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Saldo</span>
                  <span className="text-2xl font-bold text-green-600">+Rp 4.800.000</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full w-3/4 bg-linear-to-r from-green-400 to-green-500 rounded-full"></div>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <p className="text-sm text-muted-foreground">Pemasukan</p>
                    <p className="font-semibold text-green-600">Rp 8.000.000</p>
                  </div>
                  <div className="text-center p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                    <p className="text-sm text-muted-foreground">Pengeluaran</p>
                    <p className="font-semibold text-red-600">Rp 3.200.000</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Siap Kelola Keuanganmu?
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
            Bergabung sekarang dan mulai perjalanan menuju kesehatan finansial yang lebih baik.
          </p>
          <Link href="/register">
            <Button size="lg" variant="secondary" className="font-semibold">
              Daftar Gratis Sekarang
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-gray-900 text-gray-400">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold text-white mb-4">💰 QashFin</h3>
              <p className="text-sm">
                Aplikasi manajemen keuangan pribadi untuk membantu kamu mencapai stabilitas finansial.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Fitur</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="hover:text-white transition-colors">Pencatatan Transaksi</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Budget Management</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Mode Hemat</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Analisis</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="hover:text-white transition-colors">Tentang Kami</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Blog</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Kontak</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm">
            <p>© 2026 QashFin. All rights reserved</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
