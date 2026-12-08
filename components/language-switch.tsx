"use client";

import { usePathname } from "next/navigation";
import type { Locale } from "@/content/types";
import { switchLocalePath } from "@/lib/i18n";

// Links to the same page in the other language. A plain <a>: the two languages
// use separate root layouts, so this is a full page load either way.
export function LanguageSwitch({
  locale,
  label,
  name,
  targetLang,
}: {
  locale: Locale;
  label: string;
  name: string;
  targetLang: Locale;
}) {
  const pathname = usePathname() ?? "/";
  return (
    <a
      href={switchLocalePath(pathname, locale)}
      hrefLang={targetLang}
      lang={targetLang}
      className="inline-flex h-10 min-w-10 items-center justify-center rounded-full border border-ink/10 px-3 text-xs font-semibold tracking-wider text-ink transition-colors hover:border-ink"
    >
      {label}
      <span className="sr-only"> ({name})</span>
    </a>
  );
}
