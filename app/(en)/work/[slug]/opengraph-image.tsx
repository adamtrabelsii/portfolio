import { projectSlugs } from "@/content/projects";
import { ogSize, renderCaseOgImage } from "@/lib/og";

export const alt = "Case study by Adam Trabelsi";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return renderCaseOgImage(slug, "en");
}
