import type { ReactNode } from "react";
import { Inter_Tight, Instrument_Serif } from "next/font/google";
import type { Locale } from "@/content";
import { getDictionary } from "@/content";
import { RevealObserver } from "./reveal-observer";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

const sans = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight", display: "swap" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

// Shared <html> document for each language's root layout.
export function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const dict = getDictionary(locale);
  return (
    <html lang={locale} className={`${sans.variable} ${serif.variable}`}>
      <body className="min-h-dvh">
        <SiteHeader dict={dict} locale={locale} />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter dict={dict} />
        <RevealObserver />
      </body>
    </html>
  );
}
