# GetLekka: website

The marketing website for **GetLekka**, an Android app that helps small shops in Karnataka keep their **credit book,
bills, stock and supplier dues** in one place. It works without internet, and bills and reminders are shared from the
owner's own WhatsApp. Kannada voice entry is in testing.

> **Status: prototype.** A free pilot is being prepared. The app is not on the Play Store yet. The website may only say
> what the app really does: every claim is listed in [`docs/claims-register.md`](docs/claims-register.md) and the build
> fails if a forbidden claim (a price, "no app", WhatsApp voice assistant, Hindi voice, analytics...) reappears.

The app itself lives in the separate `getlekka-app` project. This repo is the website only (a static export).

## Tech stack

| Area      | Choice                                                                           |
| --------- | -------------------------------------------------------------------------------- |
| Framework | Next.js 15 (App Router) + TypeScript (strict), `output: "export"`                |
| Styling   | Tailwind CSS 3 (design tokens in `tailwind.config.ts`)                           |
| i18n      | `next-intl` — English at `/`, Kannada at `/kn/`                                  |
| Icons     | `lucide-react`                                                                   |
| Fonts     | `next/font` — Inter, Plus Jakarta Sans, Noto Sans Kannada (self-hosted at build) |
| Forms     | Formspree (no backend; endpoint ids come from environment variables)             |
| Hosting   | Static files in `out/` — planned: Cloudflare Pages                               |

No runtime server, no database, no third-party scripts.

## Getting started

Requires **Node 22** (the version CI uses) and npm.

```bash
npm ci
cp .env.example .env.local   # then fill in the Formspree ids (see below)
npm run dev
```

Open <http://localhost:3000>. In dev, English lives at `/en/` (the root `/` redirects there); Kannada is at `/kn/`. In the production build English is served at `/`.

### Scripts

| Command             | What it does                                                                             |
| ------------------- | ---------------------------------------------------------------------------------------- |
| `npm run dev`       | Dev server on port 3000                                                                  |
| `npm run build`     | Static export to `out/`, then copies `out/en` to `out/` so English is the default at `/` |
| `npm run typecheck` | `tsc --noEmit`                                                                           |
| `npm run lint`      | ESLint (Next.js + TypeScript rules)                                                      |
| `npm run format`    | Prettier — rewrite files; `npm run format:check` only checks                             |
| `npm test`          | Playwright end-to-end tests against the built site in `out/` (run `npm run build` first) |

To preview the production build, serve the folder — **do not open `out/index.html` by double-clicking**, because assets load from root-absolute paths (`/_next/...`) and will look broken:

```bash
npm run build && npx serve out
```

### Testing

Tests live in `tests/` and run against the **production build**, in a desktop and a 360 px mobile viewport. They check that every page loads in English and Kannada (one `<h1>`, correct `lang`, canonical + hreflang, no horizontal scroll, no console errors), the language switch, form validation and the "never a fake thank-you" rule, the FAQ, the chat pause button, and the mobile menu.

```bash
npx playwright install chromium   # once
npm run build && npm test
```

CI (`.github/workflows/ci.yml`) runs lint, formatting, typecheck, build, `npm audit` (production deps, high or above) and these tests on every pull request. Dependabot opens weekly dependency updates.

## Environment variables

Copy [`.env.example`](.env.example) to `.env.local`.

| Variable                           | Used by                        |
| ---------------------------------- | ------------------------------ |
| `NEXT_PUBLIC_FORMSPREE_PILOT_ID`   | Pilot sign-up form (`/pilot/`) |
| `NEXT_PUBLIC_FORMSPREE_CONTACT_ID` | Contact form (`/contact/`)     |

They are inlined at **build time**, so set them in your hosting dashboard _before_ the build. If one is missing, that form shows a "couldn't send" message with the contact email — it never shows a fake "thank you". Never commit real values or `.env` files.

## Project structure

```
messages/          en.json, kn.json — ALL user-facing text
public/            logo + icon files, _headers (security headers), _redirects (www → apex)
scripts/           copy-en-to-root.mjs (post-build step)
src/
  app/             routes: [locale]/{page,pricing,about,pilot,contact,privacy,terms}, 404, sitemap, robots
  components/      sections (Hero, Problem, HowItWorks, …), forms, ui/ (Button, Logo, SectionHeading)
  i18n/            next-intl routing + request config
  lib/             seo helpers, URL helpers (paths.ts), Formspree client (forms.ts)
  styles/          globals.css (ledger-paper utilities, chat animation)
planner.md         product + website spec (single source of truth)
DESIGN.md          design tokens and component rules
```

### Editing text (i18n)

- All visible text is in `messages/en.json` and `messages/kn.json`. **Don't hard-code strings in components.**
- Both files must keep identical keys. Add a key to both when you add one.
- Kannada runs ~20–30% longer than English; check layouts in both languages.
- Kannada must be reviewed by a native speaker before launch.

### Changing the contact email

The address appears in the message files (`common.email` and a few sentences in the legal and form text). It is currently a temporary Gmail address. When the domain is ready, replace it with `hello@getlekka.com` everywhere:

```bash
grep -rn "getlekka.hello@gmail.com" messages/
```

## Deploy

The site is a static export, so any static host works.

**Cloudflare Pages (recommended — free and allows commercial sites)**

- Build command: `npm run build`
- Output directory: `out`
- Node version: 22
- Environment variables: the two `NEXT_PUBLIC_FORMSPREE_*` ids above

`public/_headers` (security headers + CSP) and `public/_redirects` are in Cloudflare's format. Other hosts ignore them and need their own header/redirect config.

> Vercel's free Hobby plan is for non-commercial use only; check its current terms before using it for the real business site.

When you add a custom domain, update `SITE_URL` in `src/lib/seo.ts` (it drives canonical URLs, the sitemap and structured data).

## Content rules

This is a business site for a product that is not live yet. Every claim must be true today:

- No fake testimonials, ratings, user counts, "trusted by" or partner logos.
- Say "pilot starting soon" and "planned pricing (may change)", not "live" or "now available".
- Chat mockups are illustrative and labelled as such.
- Never ask for UPI PIN, OTP, bank details, Aadhaar or PAN anywhere on the site.

Full details are in [`planner.md`](planner.md).

## Accessibility & performance targets

WCAG 2.2 AA; 48 px tap targets; no horizontal scroll at 360 px; respects `prefers-reduced-motion`; Lighthouse mobile ≥ 90 on every page; no heavy animation libraries (CSS only).

## Roadmap

Done: ESLint, Prettier, Playwright tests, CI, Dependabot, `npm audit` clean, dev showcase page removed.

Open items before launch:

- [ ] OG / Twitter share images (1200×630, EN + KN)
- [ ] Run Lighthouse on every page; trim home-page JS toward the 120 kB gzip budget
- [ ] Finalize the Content Security Policy (currently allows inline scripts) and check it with securityheaders.com
- [ ] Native review of all Kannada text; legal review of Privacy Policy and Terms
- [ ] Trademark and app-store name search for "GetLekka"
- [ ] Buy the domain, set up `hello@` email, update `SITE_URL`
- [ ] Create the Formspree forms and set their ids in the hosting dashboard
- [ ] Cloudflare Web Analytics, Search Console, uptime monitoring

## License

Private repository. All rights reserved. © 2026 GetLekka.

# getlekka-site
