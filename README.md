# Adam Trabelsi — Portfolio

Personal site of Adam Trabelsi, web developer and UI/UX designer in Madrid.
Live: https://adamtrabelsi.vercel.app

## Stack
Next.js (App Router, Cache Components) · TypeScript · Tailwind CSS v4 · Framer Motion · Resend · Vercel

## Develop
```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Where things live
- `content/en.ts`, `content/es.ts`: all page copy, typed by `content/types.ts`
- `content/projects.ts`: project facts shared across languages (links, stack, images)
- `lib/site.ts`: site URL, contact details, CV paths. Change `SITE_URL` when a custom domain is added.
- `app/(en)/`: English routes at `/`; `app/(es)/es/`: Spanish routes at `/es` (separate root layouts so `<html lang>` is right)
- `public/images/work/`: compressed WebP screenshots; `public/cv/`: CV PDFs

## Environment variables (Vercel)
- `RESEND_API_KEY` (required for the contact form)
- `CONTACT_TO_EMAIL` (optional, defaults to Adam's email)
- `CONTACT_FROM_EMAIL` (optional, defaults to `onboarding@resend.dev` until a domain is verified in Resend)
