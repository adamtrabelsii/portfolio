import type { Dictionary } from "@/content";
import { PERSON, whatsappLink } from "@/lib/site";
import { ContactForm } from "./contact-form";
import { GitHub, LinkedIn, Mail, WhatsApp } from "./icons";
import { ButtonLink } from "./ui";

export function Contact({ dict }: { dict: Dictionary }) {
  const c = dict.contact;
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-ink/10 py-24 md:py-36">
      <div className="container-x grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-6" data-reveal>
          <p className="eyebrow mb-5 flex items-center gap-3">
            <span className="inline-block h-px w-8 bg-ink/30" aria-hidden />
            {c.eyebrow}
          </p>
          <h2 id="contact-title" className="text-h2 font-semibold text-balance">
            {c.title}
          </h2>
          <p className="mt-6 max-w-md text-lg text-ink-2">{c.lead}</p>

          <ButtonLink
            href={whatsappLink(c.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            variant="whatsapp"
            className="mt-10 min-h-14 px-7 text-base"
          >
            <WhatsApp className="size-5" />
            {c.whatsapp}
            <span className="hidden font-normal opacity-80 sm:inline">· {PERSON.whatsappDisplay}</span>
          </ButtonLink>

          <ul className="mt-12 flex flex-col gap-3 text-base">
            <li>
              <a href={`mailto:${PERSON.email}`} className="inline-flex items-center gap-3 underline-offset-4 hover:underline">
                <Mail className="size-5 text-ink-2" />
                {PERSON.email}
              </a>
            </li>
            <li>
              <a href={PERSON.github} target="_blank" rel="noopener noreferrer me" className="inline-flex items-center gap-3 underline-offset-4 hover:underline">
                <GitHub className="size-5 text-ink-2" />
                GitHub · adamtrabelsii
              </a>
            </li>
            <li>
              <a href={PERSON.linkedin} target="_blank" rel="noopener noreferrer me" className="inline-flex items-center gap-3 underline-offset-4 hover:underline">
                <LinkedIn className="size-5 text-ink-2" />
                LinkedIn · adamtrabelsii
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-6 lg:pt-14" data-reveal>
          <ContactForm t={c.form} />
        </div>
      </div>
    </section>
  );
}
