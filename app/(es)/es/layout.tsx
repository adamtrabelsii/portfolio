import type { Metadata, Viewport } from "next";
import { SiteShell } from "@/components/site-shell";
import { rootMetadata } from "@/lib/metadata";
import "../../globals.css";

export const metadata: Metadata = rootMetadata("es");

export const viewport: Viewport = { themeColor: "#f7f6f2" };

export default function SpanishLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell locale="es">{children}</SiteShell>;
}
