import { cacheLife } from "next/cache";
import type { Dictionary } from "@/content";
import { CV, PERSON } from "@/lib/site";
import { Download } from "./icons";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function SiteFooter({ dict }: { dict: Dictionary }) {
  const f = dict.footer;
  const year = await currentYear();
  return (
    <footer className="bg-ink text-paper">
      <div className="container-x py-16 md:py-20">
        <p className="text-[clamp(3rem,12vw,11rem)] font-semibold leading-[0.9] tracking-[-0.05em]" aria-hidden>
          Adam<span className="serif-accent font-normal text-paper/60"> Trabelsi</span>
        </p>
        <div className="mt-14 flex flex-col gap-8 border-t border-paper/15 pt-8 text-sm md:flex-row md:items-center md:justify-between">
          <p className="text-paper/70">
            © {year} {f.rights} · {PERSON.city}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            <li>
              <a href={CV.en} download hrefLang="en" className="inline-flex items-center gap-2 underline-offset-4 hover:underline">
                <Download className="size-4" /> {f.cvEn}
              </a>
            </li>
            <li>
              <a href={CV.es} download hrefLang="es" className="inline-flex items-center gap-2 underline-offset-4 hover:underline">
                <Download className="size-4" /> {f.cvEs}
              </a>
            </li>
            <li>
              <a href="#main" className="underline-offset-4 hover:underline">
                {f.backToTop} ↑
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
