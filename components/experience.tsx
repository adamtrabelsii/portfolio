import type { Dictionary } from "@/content";
import { SectionHeading } from "./ui";

export function Experience({ dict }: { dict: Dictionary }) {
  const x = dict.experience;
  return (
    <section id="experience" aria-labelledby="experience-title" className="border-t border-ink/10 py-24 md:py-36">
      <div className="container-x">
        <SectionHeading eyebrow={x.eyebrow} title={x.title} id="experience-title" />
        <ol className="mt-16 border-t border-ink/10 md:mt-20">
          {x.items.map((item, i) => (
            <li
              key={item.period + item.title}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 70}ms` }}
              className="grid gap-2 border-b border-ink/10 py-8 md:grid-cols-12 md:gap-8 md:py-10"
            >
              <p className="font-mono text-sm text-ink-2 md:col-span-3 md:pt-2">{item.period}</p>
              <div className="md:col-span-9">
                <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">
                  {item.title}
                  {item.org ? <span className="serif-accent font-normal text-ink-2"> · {item.org}</span> : null}
                </h3>
                {item.text ? <p className="mt-3 max-w-2xl text-ink-2">{item.text}</p> : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
