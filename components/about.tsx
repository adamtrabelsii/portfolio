import type { Dictionary } from "@/content";
import { SectionHeading } from "./ui";

export function About({ dict }: { dict: Dictionary }) {
  const a = dict.about;
  return (
    <section id="about" aria-labelledby="about-title" className="py-24 md:py-36">
      <div className="container-x">
        <SectionHeading eyebrow={a.eyebrow} title={a.title} id="about-title" />

        <div className="mt-16 grid gap-16 lg:mt-20 lg:grid-cols-12">
          <div className="space-y-6 text-xl leading-relaxed text-ink md:text-2xl md:leading-snug lg:col-span-7" data-reveal>
            {a.paragraphs.map((p, i) => (
              <p key={i} className={i > 0 ? "text-ink-2" : ""}>
                {p}
              </p>
            ))}
          </div>

          <div className="grid gap-12 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1" data-reveal>
            <div>
              <h3 className="eyebrow">{a.stackTitle}</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {a.stack.map((s) => (
                  <li key={s} className="rounded-full bg-surface px-4 py-2 text-sm font-medium shadow-[inset_0_0_0_1px_rgb(17_17_16/0.08)]">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="eyebrow">{a.languagesTitle}</h3>
              <ul className="mt-5 divide-y divide-ink/10 border-y border-ink/10">
                {a.languages.map((l) => (
                  <li key={l.name} className="flex justify-between py-3 text-base">
                    <span>{l.name}</span>
                    {l.level ? <span className="text-ink-2">{l.level}</span> : null}
                  </li>
                ))}
              </ul>
            </div>
            <div className="sm:col-span-2 lg:col-span-1">
              <h3 className="eyebrow">{a.educationTitle}</h3>
              <ul className="mt-5 divide-y divide-ink/10 border-y border-ink/10">
                {a.education.map((e) => (
                  <li key={e.title} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr]">
                    <span className="text-sm text-ink-2">{e.period}</span>
                    <span>
                      <span className="block font-medium">{e.title}</span>
                      <span className="text-sm text-ink-2">{e.org}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
