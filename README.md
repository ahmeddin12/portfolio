# Ahmed Mahmud · Portfolio

Personal portfolio with a terminal theme. Built with Next.js (App Router), TypeScript, Tailwind CSS, MDX and Resend.

## Getting started

Requires Node.js 20.9+ and npm.

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

## Scripts

| Command                | What it does                     |
| ---------------------- | -------------------------------- |
| `npm run dev`          | Start the dev server             |
| `npm run build`        | Production build                 |
| `npm run start`        | Serve the production build       |
| `npm run lint`         | ESLint                           |
| `npm run typecheck`    | TypeScript (`tsc --noEmit`)      |
| `npm run format`       | Format everything with Prettier  |
| `npm run format:check` | Check formatting without writing |

## Environment variables

| Name                 | Required    | Purpose                                                                                                                         |
| -------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `SITE_URL`           | Recommended | Public URL, no trailing slash. Used for canonical URLs, Open Graph and the sitemap. Falls back to the Vercel production domain. |
| `RESEND_API_KEY`     | For contact | API key from [resend.com](https://resend.com/api-keys)                                                                          |
| `CONTACT_TO_EMAIL`   | For contact | Inbox that receives contact form messages                                                                                       |
| `CONTACT_FROM_EMAIL` | Optional    | Sender address. Defaults to Resend's test sender `onboarding@resend.dev`                                                        |

### Contact form notes

- **Resend test sender**: until you verify a domain in Resend, mail can only be sent from `onboarding@resend.dev` and only **to the email address your Resend account uses**. Set `CONTACT_TO_EMAIL` to that address. After verifying a domain (Resend → Domains), set `CONTACT_FROM_EMAIL`, e.g. `Ahmed Mahmud <contact@yourdomain.com>`.
- **Reply**: messages arrive with the visitor's email as Reply-To, so you can reply directly.
- **Spam protection**: a hidden honeypot field (bots that fill it get a fake "sent") and a limit of 5 messages per IP per hour. The limit is in memory, so it is per server instance and resets on redeploy, which is fine for a portfolio.
- **Missing keys**: if `RESEND_API_KEY` or `CONTACT_TO_EMAIL` is not set, the form shows "something went wrong, please email me directly" and logs the reason on the server.

## Project structure

```
src/
  app/                 routes, layout, global styles, 404, sitemap, robots, social images
    actions/           Server Actions (contact form)
  assets/fonts/        JetBrains Mono TTF, only used to draw the social images (OFL licence)
  components/
    contact/           contact form (client component)
    layout/            site nav and footer
    mdx/               components usable inside case studies (Todo, Screenshot, Diagram)
    projects/          project cards and case-study header/nav
    sections/          home page sections
    terminal/          terminal UI pieces (prompt, window, cursor)
    ui/                generic building blocks (buttons, sections, tags, icons, Reveal)
  content/
    data.ts            ALL site copy: profile, links, skills, experience, projects
    projects/*.mdx     case study bodies, one file per slug
    types.ts           shapes for data.ts
  lib/                 helpers (validation, email, rate limit, OG images, JSON-LD, utils)
  mdx-components.tsx   typography and components for MDX
public/
  cv/                  put Ahmed_Mahmud_CV.pdf here
  images/              photo (ahmed.jpg)
  images/projects/     screenshots, one folder per case study
```

## Editing content

All text lives in [`src/content/data.ts`](src/content/data.ts). Components only render it, so you never need to touch them to change copy.

- Inline links in experience bullets and project highlights use markdown syntax: `Built [Beleqet Pay](https://beleqetpay.com), a payment rail`. They open in a new tab.
- Design tokens (colours, fonts, widths) are CSS variables at the top of [`src/app/globals.css`](src/app/globals.css).
- Photo: replace the placeholder at `public/images/ahmed.jpg` with your own (same filename). A 4:5 portrait of at least 800×1000px works best; it is cropped to fill the frame.
- Skill and stack tags are shown as CLI flags automatically (`Next.js` → `--nextjs`); write the normal name in `data.ts`.
- Experience: add or edit roles in `experience` (newest first). The commit hashes are generated from the company name and start date.
- Projects: `featured: true` shows a large card with its `highlights`; the rest go in the "More projects" grid. Only the `links` you list are shown. `hasCaseStudy: true` adds a "Read case study →" link to `/projects/<slug>`.

## Adding a case study

1. In `data.ts`, set `hasCaseStudy: true` on the project. Its title, summary, stack, links, `badge` and `notice` (the highlighted note at the top) all come from there.
2. Create `src/content/projects/<slug>.mdx` with the same slug. Copy an existing file for the section structure: Overview, My role, The problem, Architecture, Key features, Challenges & solutions, Results, Screenshots.
3. Inside MDX you can use, without importing:
   - `<Todo>…</Todo>`: a visible placeholder for something still to write. Remove them all before launch (`grep -rn "<Todo>" src/content`).
   - `<Screenshot src="/images/projects/<slug>/name.png" alt="…" caption="…" />`: shows the image if the file exists, otherwise a labelled placeholder. Add `device="mobile"` for a phone screenshot.
   - `<Diagram title="file.txt" label="description for screen readers">`, then a blank line, a fenced ` ```text ` code block with the ASCII art, a blank line and `</Diagram>`. Use a code block, not a `{…}` expression (MDX strips leading spaces inside expressions). Use plain ASCII (`+ - | v ^`), max ~43 characters wide so it fits phones.
4. MDX files are excluded from Prettier (it breaks diagram spacing), so format them by hand.

### Screenshots

Put files in `public/images/projects/<slug>/` using the names the placeholders show. Desktop screenshots: **1600×1000** (16:10). Phone screenshots: **1080×2340**. PNG, JPG or WebP all work with the same base name. Rebuild to pick up new files.

## SEO and sharing

- **Set `SITE_URL`** in production. Canonical URLs, the sitemap, `robots.txt` and social image URLs are all built from it.
- **Social images** (Open Graph and Twitter/X cards) are generated at build time as 1200×630 terminal windows: one for the site (`src/app/opengraph-image.tsx`) and one per case study (`src/app/projects/[slug]/opengraph-image.tsx`). The shared design is in `src/lib/og.tsx`. They update automatically from `data.ts`.
- **Structured data**: the home page includes a schema.org `Person` (JSON-LD) built from `data.ts` in `src/lib/json-ld.ts`.
- `/sitemap.xml` lists the home page and every case study; `/robots.txt` allows everything.

## Motion and accessibility

- Home sections fade up once as they scroll into view (`src/components/ui/reveal.tsx`, framer-motion). The hero typing effect is pure CSS.
- With `prefers-reduced-motion`, all animation is skipped and content shows immediately. Without JavaScript, content is never hidden either.
- Keyboard: a "Skip to content" link appears on the first Tab, every interactive element has an amber focus ring, and the mobile menu traps focus and closes with Escape.
