import type { Metadata, Viewport } from "next";
import { SiteShell } from "@/components/site-shell";
import { rootMetadata } from "@/lib/metadata";
import "../globals.css";

export const metadata: Metadata = rootMetadata("en");

export const viewport: Viewport = { themeColor: "#f7f6f2" };

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell locale="en">{children}</SiteShell>;
}
