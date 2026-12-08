import type { Locale } from "@/content";
import { getDictionary } from "@/content";
import { localizedPath } from "@/lib/i18n";
import { PERSON, SITE_URL } from "@/lib/site";

// schema.org Person + WebSite, so search engines know who the site is about.
export function PersonJsonLd({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const url = SITE_URL + (localizedPath("/", locale) === "/" ? "" : localizedPath("/", locale));
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: PERSON.name,
        url: SITE_URL,
        image: `${SITE_URL}/images/adam-trabelsi.webp`,
        jobTitle: locale === "es" ? "Desarrollador web y diseñador UI/UX" : "Web developer and UI/UX designer",
        email: `mailto:${PERSON.email}`,
        address: { "@type": "PostalAddress", addressLocality: "Madrid", addressCountry: "ES" },
        sameAs: [PERSON.github, PERSON.linkedin],
        knowsLanguage: ["ar", "fr", "en", "es"],
        knowsAbout: dict.about.stack,
        alumniOf: { "@type": "CollegeOrUniversity", name: "ISAMM" },
      },
      {
        "@type": "WebSite",
        "@id": `${url}#website`,
        url,
        name: PERSON.name,
        inLanguage: locale,
        description: dict.meta.description,
        publisher: { "@id": `${SITE_URL}/#person` },
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
