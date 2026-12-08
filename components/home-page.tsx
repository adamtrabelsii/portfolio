import type { Locale } from "@/content";
import { getDictionary } from "@/content";
import { About } from "./about";
import { Contact } from "./contact";
import { Experience } from "./experience";
import { Hero } from "./hero";
import { PersonJsonLd } from "./json-ld";
import { Services } from "./services";
import { Work } from "./work";

export function HomePage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  return (
    <>
      <PersonJsonLd locale={locale} />
      <Hero dict={dict} locale={locale} />
      <Work dict={dict} locale={locale} />
      <Services dict={dict} />
      <About dict={dict} />
      <Experience dict={dict} />
      <Contact dict={dict} />
    </>
  );
}
