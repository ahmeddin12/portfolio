# Progress

Build plan: 7 phases from the original brief. After each phase: `npm run lint`, `npx tsc --noEmit`, `npm run build`, commit, then summarise. Setup and editing instructions are in [README.md](README.md).

## Done

| Phase | Commit    | What                                                                                                                                                                                            |
| ----- | --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1     | `822ac3b` | Next.js 16 + TypeScript + Tailwind 4 setup, design tokens, fonts, sticky nav (active section, mobile menu), footer, all content in `src/content/data.ts`                                        |
| 2     | `8c74b62` | Terminal window component, hero with typing effect, About (photo frame, `profile.yml` facts), Skills (flag-style tags)                                                                          |
| fix   | `049a6e4` | Hero name visible ~360ms after first paint and counted for LCP; "VPS & server management" skill                                                                                                 |
| 3     | `d9a4e52` | Experience as a `git log` timeline (4 roles, newest first); featured project cards + "More projects" grid                                                                                       |
| 4     | `035e572` | MDX case studies at `/projects/[slug]` for birr-rail, beleqet, abay-suite, restoran, signalist, with visible `<Todo>` markers, screenshot placeholders and diagrams                             |
| 4b    | `73f75f8` | Case study answers applied; Signalist case study removed (card only); 13 `<Todo>` markers left                                                                                                  |
| 5     | `9c9d5cd` | Contact form: Server Action + Resend, shared zod validation (browser and server), honeypot, 5/hour/IP in-memory rate limit, terminal-style status line, works without JavaScript                |
| 6     | `1a5d546` | Scroll reveals (framer-motion, once), custom 404, sitemap, robots, JSON-LD Person, Open Graph/Twitter metadata with generated terminal-style social images, accessibility and responsive pass   |
| 7     | `96537ec` | Final checks: full axe-core report (0 violations), Lighthouse mobile runs, `zod/mini` and lazy framer-motion features to cut client JS, case-study layout-shift fix, Deploy to Vercel checklist |
| 7b    | `2528b7e` | Final case-study answers: all `<Todo>` markers resolved; Birr Rail load-test story and results table (`<DataTable>`); Beleqet stack confirmed, no screenshots for now                           |
| 8     | `d7cfbc9` | Final redesign: shell-prompt style removed, numbered section labels, new hero/About/Skills (icon chips)/Experience, "Selected work" with 9 projects, browser-framed covers, new social images   |
| 9     | `855e2c3` | Only the Birr Rail case study kept (the other three repeated the home page; old URLs redirect to `/#work`); its three screenshot slots filled from Ahmed's sandbox screenshots                  |
| 10    | (latest)  | Restoran and Signalist hidden from Selected work (commented out in `data.ts`)                                                                                                                   |

## Key decisions

- **Stack**: Next.js 16.5 (App Router, `cacheComponents` + `partialPrefetching` on), React 19, Tailwind 4 (tokens in `globals.css`), `@next/mdx`, lucide-react, framer-motion, zod, Resend. Approved extras: `@mdx-js/loader`, `@mdx-js/react`, `@types/mdx`, `prettier-plugin-tailwindcss`, `react-icons` (Simple Icons only, `react-icons/si`). Ask before adding anything else.
- **Content rules**: only facts from the brief. Anything missing is a visible `<Todo>`. Company work (Beleqet, Abay) stays at product level: no internal architecture, schemas or security details. Abay is marked as a team project, Birr Rail as sandbox-only, Signalist as a learning project. Never mention team sizes.
- **Restoran and Signalist are hidden** (commented out in `projects` in `data.ts`, 2026-12-14). Uncomment them to show them again; Signalist uses the compact card layout and its "learning project" badge. Restoran's live site was fixed separately (invalid `.htaccess` in the Restoran repo).
- **Selected work** (final redesign brief): projects in a fixed order (7 shown) with Ahmed's exact text. No company names or role lines in the Work section (Experience and case studies cover that), no "closed testing" anywhere. Navora and School Management System were removed.
- **No project filter tabs** and no category field on projects.
- **No terminal styling** except the contact form's window card (three dots). Sections use numbered labels from `navLinks` (`01 · About`). The hero is plain server-rendered text (no typing), with one blinking cursor after the headline.
- **Only Birr Rail has a case study** (since 2026-12-14). The Beleqet, Abay Suite and Restoran case studies mostly repeated the home page, so they were removed; `/projects/{beleqet,abay-suite,restoran}` redirect (308) to `/#work` in `next.config.ts`. The Abay "team project" note lives on in the Experience bullet ("in a team").
- **Case study header data** (title, summary, stack, links, badge, notice) comes from `caseStudies` in `data.ts`. The MDX holds only the body.
- **Contact form**: `src/app/actions/contact.ts` (Server Action) uses `src/lib/validation.ts` (zod, shared with the browser), `src/lib/rate-limit.ts` and `src/lib/email.ts` (Resend). `--danger` (#f87171) was added to the palette for form errors only.
- **Screenshots**: `<Screenshot>` checks `public/` at build time and shows a labelled placeholder until the file exists. Project covers (`cover.*`, optional `mobile.*`) work the same way: a styled placeholder until the file exists, never a broken image.
- **Icons**: one map from skill/stack name to icon and hover colour in `src/components/ui/tech.tsx`. Brand colours under 3:1 contrast on the chip background use amber instead.
- Commit after every phase.

## Gotchas found along the way

- `LayoutProps` / `PageProps` globals only exist after `next dev`/`build`, so explicit prop types are used to keep `tsc --noEmit` working on a fresh clone.
- `cn()` does not merge conflicting Tailwind classes. Don't pass `hidden` or a padding override to a component that sets its own; use a wrapper or a replacing prop (see `TerminalWindow`'s `bodyClassName`).
- JetBrains Mono's `latin` subset has no box-drawing characters, so diagrams use plain ASCII (`+ - | v ^`), max ~43 columns.
- MDX strips up to two leading spaces per line inside multi-line `{…}` expressions, so diagram art goes in a fenced ` ```text ` block inside `<Diagram>`.
- Prettier's MDX parser breaks diagram whitespace, so `*.mdx` is in `.prettierignore`.
- With Cache Components, an unknown `/projects/<slug>` returns HTTP 200 with the not-found UI and `noindex` (a "soft 404"); other unknown URLs return a real 404. A Proxy check would give a true 404 if ever needed.
- Line endings are pinned to LF in `.gitattributes`.
- Social images use TTF fonts from `src/assets/fonts` (next/og can't read woff2). The page title template doesn't apply to `og:title`, so case studies set it in full.
- Headless Chrome needs focus emulation for `:focus` styles to apply in screenshots and tests.
- Case-study pages await `params` at the top (no `<Suspense>`): with a boundary, the content was swapped in after first paint on slow phones and pushed the footer down (CLS 0.28).
- Simple Icons has no LinkedIn, AWS or Inngest logos (removed at the brands' request), so LinkedIn stays an inline SVG and AWS S3 / Inngest use lucide icons.
- Repeating brand-logo SVG paths inline made the home HTML 615 KB. Logos are now defined once per page as an SVG sprite (`<IconSprite>` in `page.tsx` and the case-study page) and chips use `<use>`: 443 KB (84 KB gzipped). A new chip on another page needs its icons in that page's sprite.
- Restoran's host (InfinityFree) served an error page to the headless capture browser, so it has no cover yet.
- Local Lighthouse Performance scores are unreliable on this machine: its CPU benchmark (`benchmarkIndex`) varied between 420 and 1069 between runs and Lighthouse warned that the host is slower than expected. Use PageSpeed Insights on the deployed site.

## Final check results (phase 7)

- **Lint, typecheck, build, Prettier**: all pass.
- **axe-core 4.10** (WCAG 2.0/2.1/2.2 A and AA + best practices), all page types at desktop and 360px: **0 violations**. One "needs review" item (the message textarea's background) was checked by hand: 15.7:1 contrast.
- **Lighthouse 13.8, mobile, local** (2 runs each):

  | Page      | Default (4× CPU) | Calibrated per Lighthouse docs (2× CPU) | Accessibility | Best Practices | SEO |
  | --------- | ---------------- | --------------------------------------- | ------------- | -------------- | --- |
  | Home      | 65, 70           | 86, 85                                  | 100           | 100            | 100 |
  | Birr Rail | 91, 81           | 92, 81                                  | 100           | 100            | 100 |

  CLS is 0 everywhere. The host benchmarked at 500–800 during these runs (below the range Lighthouse's calibration assumes), so Performance must be confirmed with PageSpeed Insights after deploying. If home is still below 95 there, the next lever is replacing the framer-motion scroll reveals with CSS (the brief asks for framer-motion, so that needs Ahmed's OK).

## Final redesign checks

- **Lint, typecheck, build, Prettier**: pass. No horizontal overflow at 360, 768 or 1280px.
- **axe-core 4.10** (WCAG 2.0/2.1/2.2 A and AA + best practices): **0 violations** on home (360, 768, 1280px), Birr Rail, Abay Suite (360px) and the 404. "Needs review": 2–3 text elements over the soft amber gradients (hero label, cover placeholder); amber or light text on near-black, well above 4.5:1.
- **Lighthouse 13.8, mobile, local**: home 73–74 (default 4× CPU) and 92–93 (calibrated 2× CPU), up from 65–70 / 85–86 in phase 7; Birr Rail 79–84. Accessibility, Best Practices and SEO 100, CLS 0, LCP 1.4–1.8 s. Most remaining time is React hydration on a slow host (benchmark 490–590). Confirm with PageSpeed Insights after deploying.
- Reduced motion: no cursor blink, no screenshot lift/tilt, no photo colour transition. Keyboard focus on the photo shows full colour.

## Needed from Ahmed

### Must-have before going live

- [x] **CV**: `public/cv/Ahmed_Mahmud_CV.pdf` added; all Download CV buttons verified
- [x] **Photo**: `public/images/ahmed.jpg` added (800×1000)
- [x] **Card text**: replaced with the exact text from the final update
- [x] **Approve the project covers** (captured from the public homepages; Birr Rail uses your own `cover.png`)
- [ ] **Resend**: an API key, and `CONTACT_TO_EMAIL` set to the email the Resend account uses (until a domain is verified)
- [ ] **Vercel env vars**: `SITE_URL`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, then redeploy (see README, "Deploy to Vercel")
- [ ] **After deploying**: the live-site checklist in the README, including PageSpeed Insights (mobile)

### Nice-to-have later

- [ ] **Phone screenshots** for the covers: `public/images/projects/<slug>/mobile.webp` (portrait, about 9:19) for abaymart, beleqet-jobs, birr-rail, beleqet-bazar, andromeda, abay-stock, beleqet-pay, restoran. Each appears in a phone frame over its cover.

- [x] **Birr Rail case-study screenshots**: `merchant-console`, `api-docs` and `duplicate-webhooks` (the demo shop receiving one `payment.succeeded` for three provider webhooks; there was no test-run screenshot for the old `tests` slot)
- [ ] **Custom domain**: add in Vercel, update `SITE_URL`, redeploy; verify it in Resend and set `CONTACT_FROM_EMAIL`
- [ ] **Google Search Console**: add the site and submit `/sitemap.xml`
- [ ] Optional: true 404 status for unknown `/projects/<slug>` URLs (Proxy check)
- [ ] Optional: a persistent rate limit (e.g. Upstash Redis, a new dependency) if the contact form gets spam
