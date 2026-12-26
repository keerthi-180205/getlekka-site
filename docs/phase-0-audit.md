# Phase 0: audit of the existing website

Date: 30 Dec 2026 · Branch `feat/professional-site` (snapshot of the old work is kept on `snapshot/hackathon-wip`; nothing deleted).
Status of the claims behind every sentence: see [`claims-register.md`](claims-register.md).

## 1. Health of what exists (measured today)

| Check                                                 | Result                                                                                   |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Lint, Prettier, TypeScript                            | Pass                                                                                     |
| Production build                                      | 23 static pages                                                                          |
| Browser tests                                         | 57 pass, 7 skipped by design                                                             |
| Production dependency audit                           | 0 vulnerabilities                                                                        |
| Accessibility scan (axe), 14 pages, desktop and 360px | 1 finding: heading order on the two Pricing pages                                        |
| Weight on the home page                               | JavaScript 127 KB (budget 120), fonts 266 KB                                             |
| Mobile menu                                           | Fixed in this branch (672px); **still broken on the live site (51px)**                   |
| Live site                                             | Older code from GitHub `main`; `/dev/components` is public; forms fail (no Formspree id) |

The engineering base is sound. The **content, story and several pages are wrong for the product** (it is now an Android app, not a
WhatsApp voice assistant).

## 2. What stays, what changes, what goes

**Keep (infrastructure)**: Next.js 15 static export, next-intl routing, Tailwind and tokens, Playwright, ESLint, Prettier,
CI, forms with honest failure, language switch, accessibility basics, logo and brand files, security-header file, README.

**Keep and rewrite the content of**: Header (add new pages), Footer, PageShell, PageHeader, Button, SectionHeading,
Logo, FAQ, Legal pages, Pilot and Contact forms (add nothing; connect ids later), Sticky mobile CTA, 404.

**Replace**: `PhoneChatMockup` (the WhatsApp chat) becomes a `PhoneFrame` that shows real app screenshots; Hero, Problem,
HowItWorks, Features, LanguagesStrip (voice becomes its own page), Trust, PricingTeaser, FinalCTA, BuiltForStrip.

**Remove**: the WhatsApp chat demo and pause button, the plan cards and prices, the "300 entries" limit, the Hindi/English voice
claims, the "no app" FAQ, the analytics claim in the Privacy Policy.

**New pages**: Features, How it works, Voice entry, For shops (kirana, medical, tailor, salon, mobile repair), Download (honest
"coming soon" plus pilot sign-up), Help/FAQ. Existing pages stay: Home, Pricing (becomes "Free during the pilot"), About, Pilot,
Contact, Privacy, Terms, 404.

**Kannada (`kn.json`)** is written for the old story, so it is **stale**. Phase 4 retranslates everything; until then English only.

## 3. Problems found beyond content

1. **Sign-in codes are not delivered by the app's server today.** The server's code-sending mode defaults to `disabled` (no SMS provider).
   The app's own privacy text says a code is sent by SMS. The site must not promise sign-in or online restore until this is real.
2. The app's privacy text says "we do not sell or share your data", while voice text can reach Google's language model. Needs a lawyer.
3. Backup in the app is a **file you save**; restoring that file is "not available yet" in the app.
4. The 9 PM feature is a **local reminder**, not a sent summary. The old site described it differently.
5. No share images (Open Graph), no CSP header on Vercel (the header file is in Cloudflare's format), no analytics although the policy says there is.
6. Page addresses and structured data still point to `getlekka.com`, which the owner does not own.
7. `planner.md` and `DESIGN.md` still describe the old product and name; `code.html` is an old design export.

## 4. Environments (decisions, with a recommendation)

| Environment | Purpose                             | Recommendation                                        |
| ----------- | ----------------------------------- | ----------------------------------------------------- |
| Local       | Daily work                          | `npm run dev` (English at `/en/` while developing)    |
| Preview     | One URL per pull request for review | Hosted automatically; **not indexed** (`noindex`)     |
| Production  | The public site                     | Deploys only from `main`, only when the owner says so |

**Host** (decision for the owner): **Cloudflare Pages** is the recommendation. It is free, allows commercial sites, has preview deploys, and
the repo's `_headers`/`_redirects` files are already in its format. Vercel's free Hobby plan is non-commercial; staying on Vercel means paying
for Pro and recreating headers in `vercel.json`. Either works technically.
**Domain** (owner): not purchased. Until then use the host's free address for staging and set `SITE_URL` to it.
**Email** (owner): temporary Gmail now; a domain address after purchase. **Forms**: Formspree ids needed (pilot and contact).

## 5. Inputs still needed from the owner

App screenshots (Home, Customer, Bill, Stock, Suppliers, Day summary, Voice listening, Voice confirmation), host decision,
domain, support email or phone, confirmation that there will be **no prices** shown until she decides, Formspree ids, founder
story (optional), a native Kannada reviewer, a lawyer for the legal pages.

## 6. Proposed order

1. **Phase 1**: sitemap and English copy for every page, using only claims marked TRUE or the allowed wording.
2. Owner approves copy and claims register.
3. Phases 2 to 9 as in the master prompt.
