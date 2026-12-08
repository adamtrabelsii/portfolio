import type { MetadataRoute } from "next";
import { projectSlugs } from "@/content/projects";
import { localizedPath } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

const paths = ["/", ...projectSlugs.map((s) => `/work/${s}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) => {
    const languages = {
      en: SITE_URL + localizedPath(path, "en").replace(/^\/$/, ""),
      es: SITE_URL + localizedPath(path, "es"),
    };
    const meta = {
      changeFrequency: (path === "/" ? "monthly" : "yearly") as "monthly" | "yearly",
      priority: path === "/" ? 1 : 0.8,
      alternates: { languages },
    };
    return [
      { url: languages.en, ...meta },
      { url: languages.es, ...meta },
    ];
  });
}
