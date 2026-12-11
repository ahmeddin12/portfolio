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
| 7b    | (latest)  | Final case-study answers: all `<Todo>` markers resolved; Birr Rail load-test story and results table (`<DataTable>`); Beleqet stack confirmed, no screenshots for now                           |

## Key decisions

- **Stack**: Next.js 16.5 (App Router, `cacheComponents` + `partialPrefetching` on), React 19, Tailwind 4 (tokens in `globals.css`), `@next/mdx`, lucide-react, framer-motion, zod, Resend. Approved extras: `@mdx-js/loader`, `@mdx-js/react`, `@types/mdx`, `prettier-plugin-tailwindcss`. Ask before adding anything else.
- **Content rules**: only facts from the brief. Anything missing is a visible `<Todo>`. Company work (Beleqet, Abay) stays at product level: no internal architecture, schemas or security details. Abay is marked as a team project, Birr Rail as sandbox-only, Signalist as a learning project. Never mention team sizes.
- **Signalist has no case study** (removed at Ahmed's request); it is a "More projects" card with the "learning project" badge.
- **No project filter tabs** and no category field on projects.
- **Hero typing is pure CSS** (`.typed`, `.reveal`, `.cursor` in `globals.css`). Output is hidden with `visibility`, not `opacity`, so Chrome counts the h1 for LCP. Reduced motion shows everything immediately.
- **Case study header data** (title, summary, stack, links, badge, notice) comes from `data.ts`. The MDX holds only the body.
- **Contact form**: `src/app/actions/contact.ts` (Server Action) uses `src/lib/validation.ts` (zod, shared with the browser), `src/lib/rate-limit.ts` and `src/lib/email.ts` (Resend). `--danger` (#f87171) was added to the palette for form errors only.
- **Screenshots**: `<Screenshot>` checks `public/` at build time and shows a labelled placeholder until the file exists.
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

## Needed from Ahmed

### Must-have before going live

- [ ] **CV**: `public/cv/Ahmed_Mahmud_CV.pdf` (every "Download CV" button points here)
- [ ] **Photo**: `public/images/ahmed.jpg` (4:5, at least 800×1000), replacing the "AM" placeholder
- [ ] **Card summaries** in `data.ts` reviewed
- [ ] **Resend**: an API key, and `CONTACT_TO_EMAIL` set to the email the Resend account uses (until a domain is verified)
- [ ] **Vercel env vars**: `SITE_URL`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, then redeploy (see README, "Deploy to Vercel")
- [ ] **After deploying**: the live-site checklist in the README, including PageSpeed Insights (mobile)

### Nice-to-have later

- [ ] **Beleqet screenshots**: none for now. To add later, put a `## Screenshots` section back in `beleqet.mdx`.
- [ ] **Screenshots** in `public/images/projects/<slug>/` (PNG, JPG or WebP; desktop 1600×1000, phone 1080×2340):
  - birr-rail: `merchant-console`, `api-docs`, `tests`
  - abay-suite: `abaymart`, `abay-stock`, `andromeda-properties`
  - restoran: `menu`, `checkout`, `admin-panel`
- [ ] **Custom domain**: add in Vercel, update `SITE_URL`, redeploy; verify it in Resend and set `CONTACT_FROM_EMAIL`
- [ ] **Google Search Console**: add the site and submit `/sitemap.xml`
- [ ] Optional: true 404 status for unknown `/projects/<slug>` URLs (Proxy check)
- [ ] Optional: a persistent rate limit (e.g. Upstash Redis, a new dependency) if the contact form gets spam
