import type { Dictionary } from "@/content";
import { SectionHeading } from "./ui";

export function Services({ dict }: { dict: Dictionary }) {
  const s = dict.services;
  return (
    <section id="services" aria-labelledby="services-title" className="bg-ink py-24 text-paper md:py-36">
      <div className="container-x [&_.eyebrow]:text-paper/60 [&_.eyebrow_span]:bg-paper/30">
        <SectionHeading eyebrow={s.eyebrow} title={s.title} id="services-title" />
        <ol className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-paper/10 md:mt-20 md:grid-cols-3">
          {s.items.map((item, i) => (
            <li
              key={item.title}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
              className="group flex flex-col bg-ink p-8 transition-colors duration-500 hover:bg-[#1b1b19] md:p-10"
            >
              <span className="font-mono text-sm text-paper/60">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-8 text-3xl font-semibold tracking-tight md:mt-24">{item.title}</h3>
              <p className="mt-4 leading-relaxed text-paper/70">{item.text}</p>
              <ul className="mt-8 flex flex-col gap-2 border-t border-paper/10 pt-6 text-sm text-paper/85">
                {item.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-3">
                    <span className="size-1.5 rounded-full bg-[#8f98ff]" aria-hidden />
                    {pt}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
