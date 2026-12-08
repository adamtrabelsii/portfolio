import { ogSize, renderOgImage } from "@/lib/og";

export const alt = "Adam Trabelsi, web developer and UI/UX designer in Madrid";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage("en");
}
