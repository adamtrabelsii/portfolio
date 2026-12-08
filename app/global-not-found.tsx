import type { Metadata } from "next";
import Link from "next/link";
import { Inter_Tight } from "next/font/google";
import "./globals.css";

const sans = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight", display: "swap" });

export const metadata: Metadata = {
  title: "Page not found | Adam Trabelsi",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={sans.variable}>
      <body className="grid min-h-dvh place-items-center px-6">
        <main className="max-w-md text-center">
          <p className="eyebrow">404</p>
          <h1 className="mt-4 text-5xl font-semibold tracking-tight">This page doesn&apos;t exist.</h1>
          <p className="mt-4 text-ink-2">
            <span lang="es">Esta página no existe.</span>
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link href="/" className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper hover:bg-accent">
              Home
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
