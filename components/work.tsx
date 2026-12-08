import Image from "next/image";
import Link from "next/link";
import type { Dictionary, Locale } from "@/content";
import { localePrefix } from "@/content";
import { projects } from "@/content/projects";
import { ArrowUpRight } from "./icons";
import { Parallax } from "./parallax";
import { SectionHeading, Tag } from "./ui";

export function BrowserFrame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-ink/10 bg-surface shadow-[0_30px_60px_-30px_rgb(17_17_16/0.35)] md:rounded-2xl">
      <div className="flex h-7 items-center gap-1.5 border-b border-ink/[0.07] px-3 md:h-9 md:px-4" aria-hidden>
        <span className="size-2 rounded-full bg-ink/15 md:size-2.5" />
        <span className="size-2 rounded-full bg-ink/15 md:size-2.5" />
        <span className="size-2 rounded-full bg-ink/15 md:size-2.5" />
        <span className="ml-3 truncate rounded-full bg-paper px-3 py-0.5 text-[10px] text-ink-2 md:text-xs">{label}</span>
      </div>
      {children}
    </div>
  );
}

export function Work({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const w = dict.work;
  const base = localePrefix(locale);

  return (
    <section id="work" aria-labelledby="work-title" className="py-24 md:py-36">
      <div className="container-x">
        <SectionHeading eyebrow={w.eyebrow} title={w.title} id="work-title">
          <p>{w.lead}</p>
        </SectionHeading>

        <ol className="mt-16 flex flex-col gap-24 md:mt-24 md:gap-36">
          {projects.map((p, i) => {
            const copy = w.projects[p.slug];
            const href = `${base}/work/${p.slug}`;
            const flip = i % 2 === 1;
            return (
              <li key={p.slug} className="group relative grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
                {/* Visual */}
                <div className={`relative lg:col-span-7 ${flip ? "lg:order-2" : ""}`} data-reveal>
                  <BrowserFrame label={p.urlLabel}>
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={p.cover}
                        alt={copy.coverAlt}
                        fill
                        sizes="(min-width: 1024px) 55vw, 100vw"
                        className="object-cover object-top transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
                      />
                    </div>
                  </BrowserFrame>
                  <Parallax
                    distance={40}
                    className={`absolute -bottom-10 w-[26%] max-w-40 ${flip ? "-left-3 md:-left-8" : "-right-3 md:-right-8"}`}
                  >
                    <div className="overflow-hidden rounded-[1.1rem] border-4 border-ink bg-ink shadow-[0_30px_50px_-20px_rgb(17_17_16/0.5)] md:rounded-[1.6rem] md:border-[6px]">
                      <Image
                        src={p.mobile}
                        alt={copy.mobileAlt}
                        width={390}
                        height={844}
                        sizes="160px"
                        className="aspect-[390/700] w-full object-cover object-top"
                      />
                    </div>
                  </Parallax>
                </div>

                {/* Text */}
                <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`} data-reveal>
                  <p className="eyebrow flex items-center gap-3">
                    <span className="font-mono text-ink">{String(i + 1).padStart(2, "0")}</span>
                    <span className="h-px w-6 bg-ink/20" aria-hidden />
                    {copy.kind}
                  </p>
                  <h3 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">
                    <Link href={href} className="after:absolute after:inset-0 after:content-['']">
                      {p.name}
                    </Link>
                  </h3>
                  <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-2">{copy.summary}</p>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label={dict.caseStudy.stack}>
                    {p.stack.map((s) => (
                      <Tag key={s}>{s}</Tag>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium">
                    <span className="inline-flex items-center gap-2 border-b border-ink pb-0.5 transition-colors group-hover:border-accent group-hover:text-accent">
                      {w.viewCase}
                      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative z-10 inline-flex items-center gap-1.5 text-ink-2 underline-offset-4 hover:text-ink hover:underline"
                    >
                      {w.visitSite}
                      <span className="sr-only">: {p.name}</span>
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-32 border-t border-ink/10 pt-10" data-reveal>
          <h3 className="eyebrow">{w.moreTitle}</h3>
          <ul className="mt-8 grid gap-8 sm:grid-cols-2">
            {w.small.map((s) => (
              <li key={s.name} className="group">
                <div className="relative aspect-[16/8] overflow-hidden rounded-xl border border-ink/10 bg-surface">
                  <Image
                    src={s.image}
                    alt={s.imageAlt}
                    fill
                    sizes="(min-width: 640px) 45vw, 100vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <p className="text-xl font-semibold tracking-tight">{s.name}</p>
                  <p className="text-sm text-ink-2">{s.kind}</p>
                </div>
                <p className="mt-1 text-sm text-ink-2">{s.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
