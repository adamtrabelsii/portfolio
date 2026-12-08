// Single source of truth for site-wide facts. Change SITE_URL here when a custom domain is bought.
export const SITE_URL = "https://adamtrabelsi.vercel.app";

export const PERSON = {
  name: "Adam Trabelsi",
  email: "ademtrabelsi2001@gmail.com",
  whatsappNumber: "34633454968", // E.164 without "+", as wa.me expects
  whatsappDisplay: "+34 633 454 968",
  github: "https://github.com/adamtrabelsii",
  linkedin: "https://www.linkedin.com/in/adamtrabelsii",
  city: "Madrid",
} as const;

export const CV = {
  en: "/cv/adam-trabelsi-cv-en.pdf",
  es: "/cv/adam-trabelsi-cv-es.pdf",
} as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${PERSON.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
