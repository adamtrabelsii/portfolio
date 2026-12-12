# Portfolio rebuild: status and handoff

Last updated: 12 Dec 2026. Live: https://adamtrabelsi.vercel.app (deployed from `main`).

Owner: Adam Trabelsi, full-stack developer and UI/UX designer, Madrid. Talk to him in English, concise and direct.

## Rules of the project (read first)

- **Never invent facts.** No fake metrics, testimonials, clients, dates, language levels or tech stacks. Anything missing becomes `[TO CONFIRM]` and gets asked about.
- **Never mention:** Fliqo, MuseFlow AI, Slangy, MetaMusic, Guitar Coach.
- Every change to copy goes in **both** `content/en.ts` and `content/es.ts` (Spanish from Spain).
- Commit small and often with clear messages. Run `npm run lint` and `npm run build` before pushing.
- Keep it fast: Lighthouse 95+ on mobile in all four categories is a hard requirement (currently 99–100).
- Everything must stay visible without JavaScript and with `prefers-reduced-motion`.

## Stack

- **Next.js 16.5** (App Router, Turbopack, `cacheComponents: true`), React 19, TypeScript, **Tailwind CSS v4** (CSS-first config in `app/globals.css`, no `tailwind.config`).
- Framer Motion (only for the scroll parallax in `components/parallax.tsx`, loaded with `LazyMotion`).
- Resend for the contact form (server action).
- Deployed on Vercel from GitHub. Pushing to `main` deploys production; other branches get preview URLs (Vercel login required).

**This Next.js version differs from older training data.** Before writing Next.js code, check the bundled docs in `node_modules/next/dist/docs/` (see `AGENTS.md`). Notable differences used here:
- `next/image`: use `preload` instead of the deprecated `priority`. `images.qualities` is required in `next.config.ts`.
- `params` is a Promise; pages use the global `PageProps<"/route">` type.
- With Cache Components, `new Date()` in a Server Component must be inside a `"use cache"` function (see the footer year in `components/site-footer.tsx`).
- `generateStaticParams` must return at least one param.
- `notFound()` inside a page returns HTTP 200 + `noindex` (the shell streams first). That's accepted; we chose not to add a proxy.

## Commands

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # must pass before pushing
npm run lint
```

## Project structure

```
app/
  (en)/                      English, served at /
    layout.tsx               root layout (<html lang="en">), metadata from lib/metadata.ts
    page.tsx                 home
    opengraph-image.tsx      link preview image (generated at build)
    work/[slug]/             case study pages + their OG images
  (es)/es/                   Spanish, served at /es (same structure, separate root layout)
  actions/contact.ts         server action: validates, honeypot, sends with Resend
  global-not-found.tsx       single 404 for both languages (experimental.globalNotFound)
  globals.css                design tokens (@theme), base styles, reveal/rise animations
  icon.svg, robots.ts, sitemap.ts (bilingual, with hreflang alternates)
components/                  one file per section (hero, work, services, about, experience,
                             contact, site-header, site-footer, case-study...) + small client
                             components (tilt-card, parallax, mobile-nav, language-switch,
                             reveal-observer, contact-form)
content/
  types.ts                   Dictionary type: the shape of all copy
  en.ts, es.ts               ALL page copy, per language
  projects.ts                language-independent project facts (urls, stack, images)
  index.ts                   getDictionary(locale), localePrefix, hasLocale
lib/
  site.ts                    SITE_URL, email, WhatsApp, GitHub/LinkedIn, CV paths
  i18n.ts                    localizedPath, switchLocalePath, alternatesFor (hreflang)
  metadata.ts                rootMetadata(locale), caseStudyMetadata(...)
  og.tsx                     Open Graph image rendering (fonts + portrait in assets/og/)
public/
  images/                    WebP screenshots (captured from live sites) + portrait
  cv/                        adam-trabelsi-cv-en.pdf, adam-trabelsi-cv-es.pdf
assets/og/                   TTF fonts and portrait used only for OG image generation
vercel.json                  pins framework to nextjs (the Vercel project preset is still "Other")
```

### How to do common things

- **Change text:** edit `content/en.ts` and `content/es.ts`. TypeScript enforces both have the same keys (`content/types.ts`).
- **Add a case study:** add the slug to `ProjectSlug` in `content/types.ts`, the facts and images to `content/projects.ts`, the copy under `work.projects` in both `en.ts` and `es.ts`, and screenshots to `public/images/work/<slug>/` (WebP, 1440 px wide desktop, 780 px wide mobile). Pages, sitemap and OG images are generated automatically.
- **Change contact details or domain:** `lib/site.ts` only. When a custom domain is bought, change `SITE_URL` there and attach the domain in Vercel.
- **Design tokens:** colors and type scale in the `@theme` block of `app/globals.css`. Palette: paper `#f7f6f2`, ink `#111110`, ink-2 `#55544f`, accent cobalt `#2b3ae0`, WhatsApp `#0e7a3f` (darkened for AA contrast). Fonts: Inter Tight (sans) and Instrument Serif italic (accent words), via `next/font`.
- **Animations:** add `data-reveal` to any element to fade it in on scroll. The hidden state is only added by JS to elements below the fold (`components/reveal-observer.tsx`), so content is never hidden without JS. Don't animate `opacity` on the hero headline or portrait (they are LCP candidates); use the `settle` class.

## Done

1. **Stage 1:** Next.js scaffold, design system, English home page (hero with View work / WhatsApp / Download CV, selected work, services, about, experience timeline, contact form + WhatsApp + email + GitHub + LinkedIn, footer with current year and both CVs).
2. **Stage 2:** case study pages `/work/{armonix,ardor,wissup,the-good-stove}`.
3. **Stage 3:** full Spanish version at `/es`, hreflang + canonical on every page, language switch that keeps the current page, bilingual sitemap.
4. **Stage 4:** generated OG images (home per language + each case study), Person/WebSite JSON-LD, contrast fix, no-JS and reduced-motion checks. Lighthouse (local prod build): 99–100 in all categories on mobile and desktop.
5. Merged to `main` and live.

All items from the 8 Dec 2026 audit are fixed except the CVs (see below).

## Open items (to do)

- [x] **Internships and proof (12 Dec):** SeekMake and Vacancia Travels now have one line each, from Adam. The Good Stove says 9 ebooks; Armonix says three languages. ARDOR sales are deliberately not mentioned (Adam's call).
- [ ] **Contact form broken in production (tested 12 Dec):** the live form returns an error. Most likely `RESEND_API_KEY` is missing in Vercel. Adam will set it up.
- [x] **Travelio (12 Dec):** replaced The Old Quarter in "More templates" (Adam's call; Old Quarter images removed).
- [ ] **Phone check:** Adam to test the live site on his phone.

- [x] **New CVs (12 Dec):** new EN and ES developer CVs (navy/gold design) replace the old PDFs in `public/cv/`, same file names.
- [x] **ARDOR stack:** set from the ARDOR repo's package.json (React, Vite, Tailwind CSS, Framer Motion) plus Vercel hosting.
- [ ] **Review copy written from facts, not dictated by Adam:** the "problem" and "role" text of each case study, the hero lead sentence, the about paragraphs, and the whole Spanish copy (`content/es.ts`). Adam should confirm or rewrite.
- [ ] **Confirm:** The Good Stove lists "Stripe" (seen on the live site's checkout). "Founder (2026)" says "including The Good Stove". Stack list in About (Next.js, React, TypeScript, Node.js, Supabase, Framer Motion, Resend, Vercel): add Tailwind or Figma? Languages: only Spanish has a level (C1); levels for Arabic/French/English unknown. LinkedIn URL assumed `linkedin.com/in/adamtrabelsii`.
- [ ] **Contact form:** works only if `RESEND_API_KEY` is set in Vercel (Production and Preview). Without a verified domain in Resend it sends from `onboarding@resend.dev` to Adam's own address (allowed). Optional env vars: `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`. Send a test message after deploying.
- [ ] **Nice to have:** admin portal screenshots for the Armonix case study (private, Adam would provide); a link to the ARDOR promo video; ARDOR's lower sections didn't load in the headless capture, so only 2 extra screens.
- [ ] **Optional:** set the Vercel project framework preset to Next.js in the dashboard (currently "Other"; `vercel.json` covers it).
- [ ] **Later:** French version (the i18n setup supports it: add `fr` to `Locale`, a `content/fr.ts`, an `app/(fr)/fr/` route group, and extend `lib/i18n.ts`).

## Screenshots

Captured with Playwright from the live sites (1440×900 desktop, 390×844 @2x mobile, reduced motion, cookie banner dismissed), converted with sharp to WebP quality 80. To refresh them, write a small Playwright script that does the same and drop the outputs into `public/images/work/<slug>/`.
