import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/content";
import { getDictionary, localePrefix } from "@/content";
import { projects } from "@/content/projects";
import type { ProjectBase } from "@/content/types";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "./icons";
import { ButtonLink } from "./ui";
import { BrowserFrame } from "./work";

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-4 border-t border-ink/10 py-10 md:grid-cols-12 md:gap-8 md:py-14" data-reveal>
      <h2 className="eyebrow md:col-span-4 md:pt-2">{label}</h2>
      <div className="md:col-span-8">{children}</div>
    </div>
  );
}

export function CaseStudy({ project, locale }: { project: ProjectBase; locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.caseStudy;
  const copy = dict.work.projects[project.slug];
  const base = localePrefix(locale);
  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const nextCopy = dict.work.projects[next.slug];

  return (
    <article>
      {/* Header */}
      <header className="container-x pb-12 pt-10 md:pb-16 md:pt-16">
        <Link
          href={`${base || "/"}#work`}
          className="inline-flex items-center gap-2 text-sm text-ink-2 transition-colors hover:text-ink"
        >
          <ArrowLeft className="size-4" />
          {t.back}
        </Link>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow rise flex items-center gap-3">
              <span className="font-mono text-ink">{String(index + 1).padStart(2, "0")}</span>
              <span className="h-px w-6 bg-ink/20" aria-hidden />
              {copy.kind}
            </p>
            <h1 className="settle mt-6 text-display font-semibold">{project.name}</h1>
            <p className="rise mt-8 max-w-2xl text-xl leading-relaxed text-ink-2" style={{ ["--rise-delay" as string]: "150ms" }}>
              {copy.summary}
            </p>
          </div>
          <div className="rise lg:col-span-4 lg:justify-self-end" style={{ ["--rise-delay" as string]: "250ms" }}>
            <ButtonLink href={project.url} target="_blank" rel="noopener noreferrer" variant="primary">
              {t.live}
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </ButtonLink>
          </div>
        </div>
      </header>

      {/* Cover */}
      <div className="container-x">
        <BrowserFrame label={project.urlLabel}>
          <div className="relative aspect-[16/10]">
            <Image
              src={project.cover}
              alt={copy.coverAlt}
              fill
              preload
              sizes="(min-width: 1408px) 1312px, 94vw"
              className="object-cover object-top"
            />
          </div>
        </BrowserFrame>
      </div>

      {/* Details */}
      <div className="container-x mt-20 md:mt-28">
        <Row label={t.problem}>
          <p className="text-2xl leading-snug tracking-tight md:text-3xl">{copy.problem}</p>
        </Row>
        <Row label={t.role}>
          <p className="text-xl leading-relaxed">{copy.role}</p>
        </Row>
        <Row label={t.stack}>
          <ul className="flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <li key={s} className="rounded-full bg-surface px-4 py-2 text-sm font-medium shadow-[inset_0_0_0_1px_rgb(17_17_16/0.08)]">
                {s}
              </li>
            ))}
          </ul>
        </Row>
        <Row label={t.features}>
          <ol className="grid gap-x-8 sm:grid-cols-2">
            {copy.features.map((f, i) => (
              <li key={f} className="flex gap-4 border-b border-ink/10 py-4 text-lg">
                <span className="w-6 shrink-0 pt-1 font-mono text-sm text-ink-2">{String(i + 1).padStart(2, "0")}</span>
                {f}
              </li>
            ))}
          </ol>
        </Row>
      </div>

      {/* Screens */}
      <section aria-labelledby="screens-title" className="mt-12 bg-ink py-20 md:py-28">
        <div className="container-x">
          <h2 id="screens-title" className="eyebrow text-paper/60">
            {t.screens}
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-12 md:gap-8">
            <div className="flex flex-col gap-6 md:col-span-9 md:gap-8">
              {project.gallery.map((src, i) => (
                <div key={src} data-reveal>
                  <BrowserFrame label={project.urlLabel}>
                    <div className="relative aspect-[16/10]">
                      <Image
                        src={src}
                        alt={copy.galleryAlts[i] ?? ""}
                        fill
                        sizes="(min-width: 768px) 70vw, 94vw"
                        className="object-cover object-top"
                      />
                    </div>
                  </BrowserFrame>
                </div>
              ))}
            </div>
            <div className="md:col-span-3" data-reveal>
              <div className="mx-auto max-w-64 overflow-hidden rounded-[1.6rem] border-[6px] border-paper/15 bg-paper/10 md:sticky md:top-24">
                <Image
                  src={project.mobile}
                  alt={copy.mobileAlt}
                  width={390}
                  height={844}
                  sizes="(min-width: 768px) 22vw, 16rem"
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Next project */}
      <nav aria-label={t.next} className="container-x py-20 md:py-28">
        <Link href={`${base}/work/${next.slug}`} className="group grid items-center gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="eyebrow">{t.next}</p>
            <p className="mt-4 text-h2 font-semibold transition-colors group-hover:text-accent">
              {next.name}
              <ArrowRight className="ml-4 inline size-[0.6em] align-baseline transition-transform duration-300 group-hover:translate-x-2" />
            </p>
            <p className="mt-3 text-ink-2">{nextCopy.kind}</p>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-ink/10 md:col-span-5">
            <Image
              src={next.cover}
              alt=""
              fill
              sizes="(min-width: 768px) 38vw, 94vw"
              className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
            />
          </div>
        </Link>
      </nav>
    </article>
  );
}
