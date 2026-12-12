import type { ProjectBase, ProjectSlug } from "./types";

const img = (slug: string, file: string) => `/images/work/${slug}/${file}.webp`;

export const projects: ProjectBase[] = [
  {
    slug: "armonix",
    name: "Armonix Group",
    url: "https://armonixgroup.com",
    urlLabel: "armonixgroup.com",
    stack: ["Next.js", "TypeScript", "Supabase", "Resend", "Vercel"],
    cover: img("armonix", "desktop-0"),
    mobile: img("armonix", "mobile"),
    gallery: [img("armonix", "desktop-1"), img("armonix", "desktop-3")],
  },
  {
    slug: "ardor",
    name: "ARDOR",
    url: "https://ardor-restaurant-template-premium.vercel.app",
    urlLabel: "ardor-restaurant-template-premium.vercel.app",
    stack: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Vercel"],
    cover: img("ardor", "desktop-0"),
    mobile: img("ardor", "mobile"),
    gallery: [img("ardor", "desktop-3"), img("ardor", "desktop-6")],
  },
  {
    slug: "wissup",
    name: "Wissup",
    url: "https://wissupplus.tn/en",
    urlLabel: "wissupplus.tn",
    stack: ["Next.js", "Framer Motion", "Supabase", "Vercel"],
    cover: img("wissup", "desktop-0"),
    mobile: img("wissup", "mobile"),
    gallery: [img("wissup", "desktop-1"), img("wissup", "desktop-4"), img("wissup", "desktop-6")],
  },
  {
    slug: "the-good-stove",
    name: "The Good Stove",
    url: "https://thegoodstove.com",
    urlLabel: "thegoodstove.com",
    stack: ["Next.js", "Stripe"],
    cover: img("goodstove", "desktop-0"),
    mobile: img("goodstove", "mobile"),
    gallery: [img("goodstove", "desktop-2"), img("goodstove", "desktop-7")],
  },
];

export const projectSlugs = projects.map((p) => p.slug);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function isProjectSlug(slug: string): slug is ProjectSlug {
  return projectSlugs.includes(slug as ProjectSlug);
}
