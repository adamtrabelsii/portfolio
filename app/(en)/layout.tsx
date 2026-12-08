import type { Metadata, Viewport } from "next";
import { SiteShell } from "@/components/site-shell";
import { getDictionary } from "@/content";
import { SITE_URL } from "@/lib/site";
import "../globals.css";

const dict = getDictionary("en");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: dict.meta.title, template: "%s | Adam Trabelsi" },
  description: dict.meta.description,
  authors: [{ name: "Adam Trabelsi", url: SITE_URL }],
  creator: "Adam Trabelsi",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Adam Trabelsi",
    title: dict.meta.title,
    description: dict.meta.description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: dict.meta.title, description: dict.meta.description },
};

export const viewport: Viewport = {
  themeColor: "#f7f6f2",
};

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell locale="en">{children}</SiteShell>;
}
