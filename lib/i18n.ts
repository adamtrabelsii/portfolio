import type { Metadata } from "next";
import type { Locale } from "@/content/types";

/** "/work/ardor" (English path) -> path in the given locale. */
export function localizedPath(path: string, locale: Locale) {
  if (locale === "en") return path;
  return path === "/" ? "/es" : `/es${path}`;
}

/** Current pathname -> same page in the other language. */
export function switchLocalePath(pathname: string, from: Locale) {
  if (from === "es") return pathname.replace(/^\/es(?=\/|$)/, "") || "/";
  return localizedPath(pathname, "es");
}

/** canonical + hreflang alternates for a page, given its English path. */
export function alternatesFor(path: string, locale: Locale): Metadata["alternates"] {
  return {
    canonical: localizedPath(path, locale),
    languages: {
      en: localizedPath(path, "en"),
      es: localizedPath(path, "es"),
      "x-default": localizedPath(path, "en"),
    },
  };
}
