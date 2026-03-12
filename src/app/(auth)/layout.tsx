import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Auth - QashFin",
  description: "Login atau Register untuk mengakses QashFin",
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-sky-50 to-blue-100 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/">
            <h1 className="text-3xl font-bold text-primary">
              💰 QashFin
            </h1>
          </Link>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Kelola Keuangan Pribadi dengan Mudah
          </p>
        </div>

        {/* Auth Card */}
        {children}
      </div>
    </div>
  );
}
