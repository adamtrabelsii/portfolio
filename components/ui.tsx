import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "whatsapp" | "ghost";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-paper hover:bg-accent",
  secondary: "border border-ink/15 bg-surface/60 text-ink hover:border-ink hover:bg-surface",
  whatsapp: "bg-whatsapp text-white hover:brightness-110",
  ghost: "text-ink underline-offset-4 hover:underline",
};

export function buttonClass(variant: Variant = "primary", extra = "") {
  return [
    "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[0.95rem] font-medium",
    "transition-[background-color,border-color,filter,transform] duration-300 ease-out active:scale-[0.98]",
    variants[variant],
    extra,
  ].join(" ");
}

export function ButtonLink({
  variant = "primary",
  className = "",
  children,
  ...props
}: ComponentProps<"a"> & { variant?: Variant; children: ReactNode }) {
  return (
    <a className={buttonClass(variant, className)} {...props}>
      {children}
    </a>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  id,
  children,
}: {
  eyebrow: string;
  title: string;
  id: string;
  children?: ReactNode;
}) {
  return (
    <div className="grid gap-6 md:grid-cols-12 md:items-end" data-reveal>
      <div className="md:col-span-8">
        <p className="eyebrow mb-5 flex items-center gap-3">
          <span className="inline-block h-px w-8 bg-ink/30" aria-hidden />
          {eyebrow}
        </p>
        <h2 id={id} className="text-h2 font-semibold text-balance">
          {title}
        </h2>
      </div>
      {children ? <div className="text-ink-2 md:col-span-4 md:pb-2">{children}</div> : null}
    </div>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-full border border-ink/10 px-3 py-1 text-xs font-medium text-ink-2">{children}</li>
  );
}
