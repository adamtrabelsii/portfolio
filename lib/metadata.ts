import type { Metadata } from "next";
import { getDictionary } from "@/content";
import type { Locale } from "@/content/types";
import { SITE_URL } from "./site";
import { alternatesFor, localizedPath } from "./i18n";

const ogLocale: Record<Locale, string> = { en: "en_US", es: "es_ES" };

/** Metadata shared by each language's root layout (home page values). */
export function rootMetadata(locale: Locale): Metadata {
  const dict = getDictionary(locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: dict.meta.title, template: "%s | Adam Trabelsi" },
    description: dict.meta.description,
    authors: [{ name: "Adam Trabelsi", url: SITE_URL }],
    creator: "Adam Trabelsi",
    alternates: alternatesFor("/", locale),
    openGraph: {
      type: "website",
      url: localizedPath("/", locale),
      siteName: "Adam Trabelsi",
      title: dict.meta.title,
      description: dict.meta.description,
      locale: ogLocale[locale],
      alternateLocale: Object.entries(ogLocale).filter(([l]) => l !== locale).map(([, v]) => v),
    },
    twitter: { card: "summary_large_image", title: dict.meta.title, description: dict.meta.description },
  };
}

/** Metadata for a case study page. */
export function caseStudyMetadata(slug: string, name: string, locale: Locale): Metadata {
  const copy = getDictionary(locale).work.projects[slug as keyof ReturnType<typeof getDictionary>["work"]["projects"]];
  const title = `${name}: ${copy.kind}`;
  const path = `/work/${slug}`;
  return {
    title,
    description: copy.summary,
    alternates: alternatesFor(path, locale),
    openGraph: {
      type: "article",
      url: localizedPath(path, locale),
      title,
      description: copy.summary,
      locale: ogLocale[locale],
    },
  };
}
