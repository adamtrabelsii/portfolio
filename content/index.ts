import type { Dictionary, Locale } from "./types";
import { en } from "./en";

// Spanish lands in stage 3; until then /es is not routed.
const dictionaries: Record<"en", Dictionary> & Partial<Record<Locale, Dictionary>> = { en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.en;
}

/** Whether a translated version of the site exists yet. */
export function hasLocale(locale: Locale) {
  return locale in dictionaries;
}

/** Path prefix for a locale: "" for English (default), "/es" for Spanish. */
export function localePrefix(locale: Locale) {
  return locale === "en" ? "" : `/${locale}`;
}

export type { Dictionary, Locale };
