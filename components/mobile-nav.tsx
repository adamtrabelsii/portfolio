"use client";

import { useRef } from "react";

// <details> keeps the menu usable without JavaScript; JS only closes it after a link is tapped.
export function MobileNav({
  links,
  menuLabel,
  closeLabel,
  navLabel,
}: {
  links: { href: string; label: string }[];
  menuLabel: string;
  closeLabel: string;
  navLabel: string;
}) {
  const ref = useRef<HTMLDetailsElement>(null);

  return (
    <details ref={ref} className="group md:hidden">
      <summary className="flex h-10 cursor-pointer list-none items-center gap-2 rounded-full bg-ink px-4 text-sm font-medium text-paper [&::-webkit-details-marker]:hidden">
        <span className="group-open:hidden">{menuLabel}</span>
        <span className="hidden group-open:inline">{closeLabel}</span>
      </summary>
      <nav
        aria-label={navLabel}
        className="absolute inset-x-0 top-16 border-b border-ink/10 bg-paper px-5 pb-8 pt-4 shadow-[0_24px_48px_-24px_rgb(0_0_0/0.25)]"
      >
        <ul className="flex flex-col">
          {links.map((l) => (
            <li key={l.href} className="border-b border-ink/[0.07]">
              <a
                href={l.href}
                onClick={() => ref.current?.removeAttribute("open")}
                className="flex items-center justify-between py-4 text-2xl font-semibold tracking-tight"
              >
                {l.label}
                <span aria-hidden className="text-ink-2">→</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </details>
  );
}
