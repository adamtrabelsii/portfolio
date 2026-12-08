"use client";

import { useActionState } from "react";
import { sendContact, type ContactState } from "@/app/actions/contact";
import type { Dictionary } from "@/content";
import { buttonClass } from "./ui";
import { ArrowRight } from "./icons";

const initial: ContactState = { status: "idle" };

const inputClass =
  "peer w-full rounded-2xl border border-ink/15 bg-surface px-4 pb-3 pt-7 text-base text-ink outline-none transition-colors placeholder:text-transparent focus:border-ink focus-visible:outline-none";
const labelClass =
  "pointer-events-none absolute left-4 top-2.5 text-xs font-medium text-ink-2 transition-colors peer-focus:text-ink";

export function ContactForm({ t }: { t: Dictionary["contact"]["form"] }) {
  const [state, action, pending] = useActionState(sendContact, initial);

  if (state.status === "success") {
    return (
      <p role="status" className="rounded-2xl border border-ink/10 bg-surface p-8 text-lg">
        {t.success}
      </p>
    );
  }

  return (
    <form action={action} className="grid gap-4" noValidate={false}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="relative">
          <input id="cf-name" name="name" type="text" required maxLength={120} autoComplete="name" placeholder={t.name} className={inputClass} />
          <label htmlFor="cf-name" className={labelClass}>{t.name}</label>
        </div>
        <div className="relative">
          <input id="cf-email" name="email" type="email" required maxLength={200} autoComplete="email" placeholder={t.email} className={inputClass} />
          <label htmlFor="cf-email" className={labelClass}>{t.email}</label>
        </div>
      </div>
      <div className="relative">
        <textarea id="cf-message" name="message" required minLength={5} maxLength={5000} rows={5} placeholder={t.message} className={`${inputClass} resize-y`} />
        <label htmlFor="cf-message" className={labelClass}>{t.message}</label>
      </div>

      {/* Honeypot: hidden from people and assistive tech, tempting for bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="cf-company">{t.honeypot}</label>
        <input id="cf-company" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={pending} className={buttonClass("primary", "disabled:opacity-60")}>
          {pending ? t.sending : t.submit}
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </button>
        <p role="status" aria-live="polite" className="text-sm text-ink-2">
          {state.status === "error" ? t.error : state.status === "invalid" ? t.invalid : ""}
        </p>
      </div>
    </form>
  );
}
