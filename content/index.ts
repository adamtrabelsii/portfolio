import type { Dictionary, Locale } from "./types";
import { en } from "./en";
import { es } from "./es";

export const locales = ["en", "es"] as const satisfies readonly Locale[];

const dictionaries: Partial<Record<Locale, Dictionary>> & Record<"en", Dictionary> = { en, es };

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
