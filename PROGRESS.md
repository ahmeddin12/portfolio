# Progress

Build plan: 7 phases from the original brief. After each phase: `npm run lint`, `npx tsc --noEmit`, `npm run build`, commit, then summarise. Setup and editing instructions are in [README.md](README.md).

## Done

| Phase | Commit    | What                                                                                                                                                                                          |
| ----- | --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1     | `822ac3b` | Next.js 16 + TypeScript + Tailwind 4 setup, design tokens, fonts, sticky nav (active section, mobile menu), footer, all content in `src/content/data.ts`                                      |
| 2     | `8c74b62` | Terminal window component, hero with typing effect, About (photo frame, `profile.yml` facts), Skills (flag-style tags)                                                                        |
| fix   | `049a6e4` | Hero name visible ~360ms after first paint and counted for LCP; "VPS & server management" skill                                                                                               |
| 3     | `d9a4e52` | Experience as a `git log` timeline (4 roles, newest first); featured project cards + "More projects" grid                                                                                     |
| 4     | `035e572` | MDX case studies at `/projects/[slug]` for birr-rail, beleqet, abay-suite, restoran, signalist, with visible `<Todo>` markers, screenshot placeholders and diagrams                           |
| 4b    | `73f75f8` | Case study answers applied; Signalist case study removed (card only); 13 `<Todo>` markers left                                                                                                |
| 5     | `9c9d5cd` | Contact form: Server Action + Resend, shared zod validation (browser and server), honeypot, 5/hour/IP in-memory rate limit, terminal-style status line, works without JavaScript              |
| 6     | (this)    | Scroll reveals (framer-motion, once), custom 404, sitemap, robots, JSON-LD Person, Open Graph/Twitter metadata with generated terminal-style social images, accessibility and responsive pass |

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
- With Cache Components, an unknown `/projects/<slug>` returns HTTP 200 with the not-found UI and `noindex` (a "soft 404"). A Proxy check would give a true 404 if ever needed.
- Line endings are pinned to LF in `.gitattributes`.
- Social images use TTF fonts from `src/assets/fonts` (next/og can't read woff2). The page title template doesn't apply to `og:title`, so case studies set it in full.
- Headless Chrome needs focus emulation for `:focus` styles to apply in screenshots and tests.
- Accessibility was checked with custom DOM checks and computed contrast ratios. A full axe-core run was blocked by tool permissions in this environment; it can be done in phase 7 if allowed.

## Left to do

- **Phase 7, Final check**: lint, typecheck, build, Lighthouse checklist (target 95+ on mobile), final README, list of everything still needed from Ahmed.

## Needed from Ahmed

- [ ] Answers to the 13 remaining `<Todo>` markers: `grep -rn "<Todo>" src/content/projects`
- [ ] Photo: `public/images/ahmed.jpg` (4:5, at least 800×1000)
- [ ] CV: `public/cv/Ahmed_Mahmud_CV.pdf`
- [ ] Screenshots in `public/images/projects/<slug>/` (PNG, JPG or WebP; desktop 1600×1000, phone 1080×2340):
  - birr-rail: `merchant-console`, `api-docs`, `tests`
  - beleqet: `jobs`, `bazar`, `pay`, `mobile-app` (phone)
  - abay-suite: `abaymart`, `abay-stock`, `andromeda-properties`
  - restoran: `menu`, `checkout`, `admin-panel`
- [ ] Review of the project card summaries in `data.ts`
- [ ] Resend API key in `.env.local` and in Vercel. Until a domain is verified in Resend, `CONTACT_TO_EMAIL` must be the address the Resend account uses (see README, "Contact form notes")
