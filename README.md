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

| Name               | Required    | Purpose                                                                                                                         |
| ------------------ | ----------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `SITE_URL`         | Recommended | Public URL, no trailing slash. Used for canonical URLs, Open Graph and the sitemap. Falls back to the Vercel production domain. |
| `RESEND_API_KEY`   | For contact | API key from [resend.com](https://resend.com/api-keys)                                                                          |
| `CONTACT_TO_EMAIL` | For contact | Inbox that receives contact form messages                                                                                       |

## Project structure

```
src/
  app/                 routes, layout, global styles, metadata files
  components/
    layout/            site nav and footer
    terminal/          terminal UI pieces (prompt, windows, typing effect)
    ui/                generic building blocks (buttons, sections, icons)
  content/
    data.ts            ALL site copy: profile, links, skills, experience, projects
    types.ts           shapes for data.ts
  lib/                 helpers (utils, site URL, hooks)
public/
  cv/                  put Ahmed_Mahmud_CV.pdf here
  images/              photo (ahmed.jpg) and project screenshots
```

## Editing content

All text lives in [`src/content/data.ts`](src/content/data.ts). Components only render it, so you never need to touch them to change copy.

- Inline links in experience bullets and project highlights use markdown syntax: `Built [Beleqet Pay](https://beleqetpay.com), a payment rail`. They open in a new tab.
- Design tokens (colours, fonts, widths) are CSS variables at the top of [`src/app/globals.css`](src/app/globals.css).
- Photo: replace the placeholder at `public/images/ahmed.jpg` with your own (same filename). A 4:5 portrait of at least 800×1000px works best; it is cropped to fill the frame.
- Skill and stack tags are shown as CLI flags automatically (`Next.js` → `--nextjs`); write the normal name in `data.ts`.
- Experience: add or edit roles in `experience` (newest first). The commit hashes are generated from the company name and start date.
- Projects: `featured: true` shows a large card with its `highlights`; the rest go in the "More projects" grid. Only the `links` you list are shown. `hasCaseStudy: true` adds a "Read case study →" link to `/projects/<slug>`.
