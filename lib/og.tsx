import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getDictionary } from "@/content";
import { getProject } from "@/content/projects";
import type { Locale } from "@/content/types";

export const ogSize = { width: 1200, height: 630 };

const dir = join(process.cwd(), "assets/og");

// Link preview card (WhatsApp, LinkedIn, X...). Rendered once at build time.
// Cached so the build can prerender the image instead of reading files per request.
async function loadAssets() {
  "use cache";
  const [sans, serif, portrait] = await Promise.all([
    readFile(join(dir, "InterTight-SemiBold.ttf")),
    readFile(join(dir, "InstrumentSerif-Italic.ttf")),
    readFile(join(dir, "portrait.jpg")),
  ]);
  return {
    sans: new Uint8Array(sans).buffer,
    serif: new Uint8Array(serif).buffer,
    portrait: `data:image/jpeg;base64,${portrait.toString("base64")}`,
  };
}

export async function renderOgImage(locale: Locale) {
  const { sans, serif, portrait } = await loadAssets();
  const h = getDictionary(locale).hero;
  const role = locale === "es" ? "Desarrollador web y diseñador UI/UX · Madrid" : "Web developer & UI/UX designer · Madrid";

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#f7f6f2", padding: 64, fontFamily: "Inter Tight", color: "#111110" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, paddingRight: 48 }}>
          <div style={{ display: "flex", alignItems: "center", fontSize: 24, letterSpacing: 3, textTransform: "uppercase", color: "#55544f" }}>
            <div style={{ width: 12, height: 12, borderRadius: 6, background: "#2b3ae0", marginRight: 16 }} />
            Adam Trabelsi
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", fontSize: 64, lineHeight: 1.02, letterSpacing: -2 }}>
            <span>{h.title[0]}</span>
            <span style={{ fontFamily: "Instrument Serif", color: "#2b3ae0", letterSpacing: -0.5 }}>{h.title[1]}</span>
            <span>{h.title[2]}</span>
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#55544f" }}>{role}</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- rendered by next/og, not the browser */}
        <img
          src={portrait}
          width={360}
          height={502}
          style={{ borderRadius: 32, objectFit: "cover", alignSelf: "center" }}
          alt=""
        />
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Inter Tight", data: sans, weight: 600, style: "normal" },
        { name: "Instrument Serif", data: serif, weight: 400, style: "italic" },
      ],
    },
  );
}

// Case study card: project name and kind next to its homepage screenshot.
async function loadCover(slug: string) {
  "use cache";
  const { default: sharp } = await import("sharp");
  const project = getProject(slug);
  if (!project) return null;
  const buf = await sharp(join(process.cwd(), "public", project.cover))
    .resize({ width: 760 })
    .jpeg({ quality: 80 })
    .toBuffer();
  return `data:image/jpeg;base64,${buf.toString("base64")}`;
}

export async function renderCaseOgImage(slug: string, locale: Locale) {
  const project = getProject(slug);
  const [{ sans, serif }, cover] = await Promise.all([loadAssets(), loadCover(slug)]);
  const copy = project ? getDictionary(locale).work.projects[project.slug] : null;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#f7f6f2", padding: 64, fontFamily: "Inter Tight", color: "#111110" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 360, paddingRight: 40 }}>
          <div style={{ display: "flex", alignItems: "center", fontSize: 22, letterSpacing: 3, textTransform: "uppercase", color: "#55544f" }}>
            <div style={{ width: 12, height: 12, borderRadius: 6, background: "#2b3ae0", marginRight: 16 }} />
            {copy?.kind ?? ""}
          </div>
          <div style={{ display: "flex", fontSize: 72, lineHeight: 1, letterSpacing: -2.5 }}>{project?.name ?? "Adam Trabelsi"}</div>
          <div style={{ display: "flex", fontSize: 28, color: "#55544f" }}>
            <span style={{ fontFamily: "Instrument Serif", color: "#2b3ae0", marginRight: 10 }}>{locale === "es" ? "por" : "by"}</span> Adam Trabelsi
          </div>
        </div>
        {cover ? (
          // eslint-disable-next-line @next/next/no-img-element -- rendered by next/og, not the browser
          <img src={cover} width={712} height={445} alt="" style={{ borderRadius: 20, objectFit: "cover", objectPosition: "top", alignSelf: "center", border: "1px solid #e3e1da" }} />
        ) : null}
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Inter Tight", data: sans, weight: 600, style: "normal" },
        { name: "Instrument Serif", data: serif, weight: 400, style: "italic" },
      ],
    },
  );
}
