import "./globals.css";
import Link from "next/link";
import { ReactNode } from "react";

export const metadata = {
  title: "Pizza Planet",
  description: "Hot & Fresh Pizzas",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-slate-800">
        <header className="bg-red-600 text-white p-4 flex justify-between">
          <h1 className="font-bold text-xl">🍕 Pizza Planet</h1>
          <nav className="space-x-4">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/menu">Menu</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </header>
        <main className="min-h-[70vh] p-6">{children}</main>
        <footer className="bg-slate-900 text-white text-center p-4">
          © {new Date().getFullYear()} Pizza Planet
        </footer>
      </body>
    </html>
  );
}
