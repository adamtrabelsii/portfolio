import Image from "next/image";
import type { Dictionary, Locale } from "@/content";
import { CV, whatsappLink } from "@/lib/site";
import portrait from "@/public/images/adam-trabelsi.webp";
import { ArrowRight, Download, WhatsApp } from "./icons";
import { ButtonLink } from "./ui";
import { TiltCard } from "./tilt-card";

export function Hero({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const h = dict.hero;
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      {/* soft background grid, decorative */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgb(17_17_16/0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgb(17_17_16/0.045)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_30%_20%,black_20%,transparent_70%)]"
      />
      <div className="container-x relative grid gap-12 pb-16 pt-10 md:pt-16 lg:grid-cols-12 lg:gap-10 lg:pb-20 lg:pt-16">
        <div className="lg:col-span-8">
          <p className="eyebrow rise mb-8 flex items-center gap-3" style={{ ["--rise-delay" as string]: "50ms" }}>
            <span className="relative flex size-2" aria-hidden>
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent/60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {h.eyebrow}
          </p>

          <h1 id="hero-title" className="settle text-display font-semibold text-balance">
            {h.title[0]}
            <span className="serif-accent text-accent">{h.title[1]}</span>
            {h.title[2]}
          </h1>

          <p className="rise mt-8 max-w-xl text-lg leading-relaxed text-ink-2 md:text-xl" style={{ ["--rise-delay" as string]: "200ms" }}>
            {h.lead}
          </p>

          <div className="rise mt-10 flex flex-wrap gap-3" style={{ ["--rise-delay" as string]: "300ms" }}>
            <ButtonLink href="#work" variant="primary">
              {h.ctaWork}
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </ButtonLink>
            <ButtonLink href={whatsappLink(h.whatsappMessage)} variant="whatsapp" target="_blank" rel="noopener noreferrer">
              <WhatsApp className="size-[1.1rem]" />
              {h.ctaWhatsApp}
            </ButtonLink>
            <ButtonLink href={CV[locale]} variant="secondary" download>
              <Download className="size-4" />
              {h.ctaCv}
            </ButtonLink>
          </div>
        </div>

        <div className="lg:col-span-4 lg:pt-4">
          <TiltCard className="settle mx-auto w-full max-w-[17rem] sm:max-w-[22rem] lg:ml-auto lg:mr-0">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-line shadow-[0_40px_80px_-40px_rgb(17_17_16/0.45)]">
              <Image
                src={portrait}
                alt={h.photoAlt}
                preload
                placeholder="blur"
                sizes="(min-width: 1024px) 22rem, (min-width: 640px) 22rem, 90vw"
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-paper/85 px-4 py-3 backdrop-blur-md">
                <p className="text-sm font-semibold">Adam Trabelsi</p>
                <p className="text-xs text-ink-2">{h.facts[1].value}</p>
              </div>
            </div>
          </TiltCard>
        </div>

        <dl className="grid grid-cols-1 border-t border-ink/10 sm:grid-cols-3 lg:col-span-12">
          {h.facts.map((f) => (
            <div key={f.label} className="flex items-baseline justify-between gap-4 border-b border-ink/10 py-5 sm:block sm:border-b-0 sm:border-r sm:px-6 sm:first:pl-0 sm:last:border-r-0">
              <dt className="eyebrow">{f.label}</dt>
              <dd className="text-right text-base font-medium sm:mt-2 sm:text-left sm:text-lg">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
