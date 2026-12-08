import { ogSize, renderOgImage } from "@/lib/og";

export const alt = "Adam Trabelsi, desarrollador web y diseñador UI/UX en Madrid";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage("es");
}
