# Ahmed Mahmud · Portfolio

Personal portfolio: dark theme with an amber accent. Built with Next.js (App Router), TypeScript, Tailwind CSS, MDX and Resend.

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
    projects/          Selected work rows/cards, screenshot frames, case-study header/nav
    sections/          home page sections
    terminal/          window card (contact form only) and blinking cursor
    ui/                generic building blocks (buttons, sections, tech chips, icons, Reveal)
  content/
    data.ts            ALL site copy: profile, links, skills, experience, projects, case studies
    projects/*.mdx     case study bodies, one file per slug
    types.ts           shapes for data.ts
  lib/                 helpers (validation, email, rate limit, OG images, JSON-LD, utils)
  mdx-components.tsx   typography and components for MDX
public/
  cv/                  put Ahmed_Mahmud_CV.pdf here
  images/              photo (ahmed.jpg)
  images/projects/     project covers (one folder per project) and case-study screenshots
```

## Editing content

All text lives in [`src/content/data.ts`](src/content/data.ts). Components only render it, so you never need to touch them to change copy.

- Inline links in experience bullets and project highlights use markdown syntax: `Built [Beleqet Pay](https://beleqetpay.com), a payment rail`. They open in a new tab.
- Design tokens (colours, fonts, widths) are CSS variables at the top of [`src/app/globals.css`](src/app/globals.css).
- Photo: `public/images/ahmed.jpg`. A 4:5 portrait of at least 800×1000px works best; it is cropped to fill the frame. The warm grayscale look is CSS only (full colour on hover/focus), so keep the original colour photo.
- Skills and project stacks are chips with icons. Icons and hover colours are mapped by name in [`src/components/ui/tech.tsx`](src/components/ui/tech.tsx); a name that isn't there gets a generic icon, so add new skills to that map too.
- Experience: add or edit roles in `experience` (newest first).
- Selected work: `projects` is shown in order. `layout: "flagship"` gives a large alternating row with `highlights`; `"card"` a grid card with a screenshot; `"compact"` a grid card without one. `platforms` adds the Web / Android / iOS / Telegram badges. Only the `links` you list are shown ("Live site ↗", "GitHub ↗"), and `caseStudy: "<slug>"` adds "Case study →". Several projects can share one case study.

## Adding a case study

1. In `data.ts`, add an entry to `caseStudies`. Its title, summary, stack, links, `badge`, `context` and `notice` (the highlighted note at the top) all come from there. Point projects at it with `caseStudy: "<slug>"`.
2. Create `src/content/projects/<slug>.mdx` with the same slug. Copy an existing file for the section structure: Overview, My role, The problem, Architecture, Key features, Challenges & solutions, Results, Screenshots.
3. Inside MDX you can use, without importing:
   - `<Todo>…</Todo>`: a visible placeholder for something still to write. Remove them all before launch (`grep -rn "<Todo>" src/content`).
   - `<Screenshot src="/images/projects/<slug>/name.png" alt="…" caption="…" />`: shows the image if the file exists, otherwise a labelled placeholder. Add `device="mobile"` for a phone screenshot.
   - `<Diagram title="file.txt" label="description for screen readers">`, then a blank line, a fenced ` ```text ` code block with the ASCII art, a blank line and `</Diagram>`. Use a code block, not a `{…}` expression (MDX strips leading spaces inside expressions). Use plain ASCII (`+ - | v ^`), max ~43 characters wide so it fits phones.
   - `<DataTable caption="…" columns={["Test", "Result"]} rows={[["…", "…"]]} />`: a small table (MDX has no Markdown tables without an extra plugin). The first cell of each row is its header.
4. MDX files are excluded from Prettier (it breaks diagram spacing), so format them by hand.

### Screenshots

**Project covers** (Selected work): `public/images/projects/<slug>/cover.webp`, using the project's `slug` from `data.ts`. Capture the public homepage at 1440×900 with 2× pixel density (2880×1800, 16:10). Covers sit in a browser frame showing the live site's domain, cropped from the top. Without a cover, a styled placeholder with the product name is shown instead.

**Optional phone shot**: add `public/images/projects/<slug>/mobile.webp` (a portrait phone screenshot, about 9:19) and it appears in a phone frame overlapping the cover's bottom-right corner.

**Case-study screenshots**: put files in `public/images/projects/<slug>/` (the case study's slug) using the names the placeholders show. Desktop: **1600×1000** (16:10). Phone: **1080×2340**.

PNG, JPG or WebP all work with the same base name. Rebuild to pick up new files.

## SEO and sharing

- **Set `SITE_URL`** in production. Canonical URLs, the sitemap, `robots.txt` and social image URLs are all built from it.
- **Social images** (Open Graph and Twitter/X cards) are generated at build time as 1200×630 cards in the site's palette: one for the site (`src/app/opengraph-image.tsx`) and one per case study (`src/app/projects/[slug]/opengraph-image.tsx`). The shared design is in `src/lib/og.tsx`. They update automatically from `data.ts`.
- **Structured data**: the home page includes a schema.org `Person` (JSON-LD) built from `data.ts` in `src/lib/json-ld.ts`.
- `/sitemap.xml` lists the home page and every case study; `/robots.txt` allows everything.

## Motion and accessibility

- Home sections fade up once as they scroll into view (`src/components/ui/reveal.tsx`, framer-motion). The hero renders immediately, with only a blinking cursor.
- With `prefers-reduced-motion`, all animation is skipped and content shows immediately: no cursor blink, no screenshot lift or tilt, no photo colour transition. Without JavaScript, content is never hidden either.
- Keyboard: a "Skip to content" link appears on the first Tab, every interactive element has an amber focus ring, and the mobile menu traps focus and closes with Escape.

## Deploy to Vercel

### 1. Push the code to GitHub

Create an empty repository on GitHub, then:

```bash
git branch -M main          # optional: rename master to main
git remote add origin https://github.com/ahmeddin12/<repo-name>.git
git push -u origin main
```

### 2. Import the project

In [Vercel](https://vercel.com/new), choose **Add New → Project** and import the repository. Vercel detects Next.js automatically; keep the default build settings.

### 3. Environment variables

Under **Settings → Environment Variables**, add these for **Production** (and Preview, if you use preview deployments):

| Name                 | Value                                                                                   |
| -------------------- | --------------------------------------------------------------------------------------- |
| `SITE_URL`           | Your live URL, no trailing slash, e.g. `https://ahmed-mahmud.vercel.app`                |
| `RESEND_API_KEY`     | Your key from [resend.com/api-keys](https://resend.com/api-keys)                        |
| `CONTACT_TO_EMAIL`   | Your inbox. Until you verify a domain in Resend, use the email your Resend account uses |
| `CONTACT_FROM_EMAIL` | Optional, only after verifying a domain in Resend                                       |

`SITE_URL` is baked in at build time, so **redeploy after adding or changing it** (Deployments → ⋯ → Redeploy).

### 4. Check the live site

- [ ] Home page loads with the name and headline straight away; nav links scroll to each section.
- [ ] On a phone: the menu opens full screen and closes after choosing a section.
- [ ] **Download CV** opens the PDF.
- [ ] Every "Case study →" link opens its page, and "Back to selected work" returns.
- [ ] `/does-not-exist` shows the 404 page.
- [ ] `/sitemap.xml` and `/robots.txt` show your live domain, not `localhost`.
- [ ] Social preview: paste the URL into [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/); the branded image appears.
- [ ] Contact form: send yourself a test message. It should arrive with the sender as Reply-To. If it doesn't, open the project's **Logs** in Vercel and look for lines starting with `[contact]`.
- [ ] Performance: run [PageSpeed Insights](https://pagespeed.web.dev/) on the home page and one case study (mobile).

### Custom domain (later)

Add the domain in Vercel (**Settings → Domains**), set `SITE_URL` to it and redeploy. To send mail from your own address, verify the domain in Resend and set `CONTACT_FROM_EMAIL`.

## Performance

- Pages are prerendered static HTML; the hero needs no JavaScript.
- Brand logos are defined once per page as an SVG sprite (`src/components/ui/icon-sprite.tsx`) and reused by every chip, instead of repeating large SVG paths.
- Client JavaScript is limited to the nav, the contact form (validated with `zod/mini`) and the scroll reveals (framer-motion features load lazily).
- Measure on the deployed site with [PageSpeed Insights](https://pagespeed.web.dev/). Local Lighthouse scores depend heavily on the machine's CPU: Lighthouse warns when the host is slower than it expects, and its docs explain [calibrating the CPU slowdown](https://github.com/GoogleChrome/lighthouse/blob/main/docs/throttling.md#calibrating-the-cpu-slowdown).
