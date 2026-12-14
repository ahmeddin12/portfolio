/**
 * All site copy lives here. Edit text in this file; components only render it.
 * Inline links in rich-text fields use markdown syntax: [label](https://...).
 */
import type {
  About,
  CaseStudy,
  NavLink,
  Profile,
  Project,
  Role,
  SkillGroup,
  SocialLink,
} from "./types";

/* ------------------------------------------------------------------ */
/* Profile & links                                                     */
/* ------------------------------------------------------------------ */

export const profile: Profile = {
  name: "Ahmed Mahmud",
  role: "Full Stack Developer",
  headline: "I build software that works in the real world.",
  tagline:
    "Full stack developer shipping web and mobile products used by thousands of people across Ethiopia.",
  description:
    "Ahmed Mahmud, full stack developer building fast, reliable web and mobile products with TypeScript, React, Next.js and NestJS.",
  location: "Addis Ababa, Ethiopia",
  availability: "Available for new opportunities",
  workPreference: "open to remote",
  email: "ahmed01.dev@gmail.com",
  cvPath: "/cv/Ahmed_Mahmud_CV.pdf",
  photo: { src: "/images/ahmed.jpg", alt: "Portrait of Ahmed Mahmud" },
  // Used for search engines (structured data).
  school: "Haramaya University",
  spokenLanguages: ["Amharic", "English"],
  copyright: "© 2026 Ahmed Mahmud · Addis Ababa, Ethiopia",
};

export const socialLinks: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/ahmeddin12",
    icon: "github",
    handle: "ahmeddin12",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ahmeddin12/",
    icon: "linkedin",
    handle: "in/ahmeddin12",
  },
  {
    label: "X",
    href: "https://x.com/hamoudi_6108",
    icon: "x",
    handle: "@hamoudi_6108",
  },
  {
    label: "Telegram",
    href: "https://t.me/ibnuMahmud",
    icon: "telegram",
    handle: "@ibnuMahmud",
  },
  {
    label: "Email",
    href: `mailto:${profile.email}`,
    icon: "email",
    handle: profile.email,
  },
];

export const navLinks: NavLink[] = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const about: About = {
  bio: [
    "I'm a full stack developer with 3 years of experience, based in Addis Ababa, Ethiopia. I work mainly with TypeScript, React, Next.js, React Native, NestJS, Prisma and PostgreSQL, and I enjoy owning features end to end, from database design and APIs to fast, polished interfaces. I've built products used by thousands of people, and I care about software that is reliable, well tested and simple to use.",
  ],
  builds: [
    { label: "Web platforms", icon: "web" },
    { label: "Mobile apps", icon: "mobile" },
    { label: "Telegram bots & Mini Apps", icon: "telegram" },
    { label: "Automations", icon: "automation" },
  ],
  facts: [
    { label: "Location", value: "Addis Ababa, Ethiopia" },
    { label: "Experience", value: "3 years" },
    { label: "Languages", value: "Amharic (native), English (fluent)" },
    { label: "Education", value: "BSc Computer Science, Haramaya University" },
  ],
};

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: "Languages",
    items: ["JavaScript", "TypeScript", "PHP", "Python", "SQL", "C++"],
  },
  {
    id: "frontend",
    title: "Frontend",
    items: [
      "React",
      "Next.js",
      "React Native",
      "Expo",
      "Tailwind CSS",
      "Redux",
      "Zustand",
      "React Query",
      "Bootstrap",
      "Vite",
      "HTML5",
      "CSS3",
    ],
  },
  {
    id: "backend",
    title: "Backend",
    items: [
      "NestJS",
      "Node.js",
      "Laravel",
      "Django",
      "REST APIs",
      "JWT & OAuth",
      "WebSockets (Socket.io)",
      "Background jobs & queues",
      "Swagger/OpenAPI",
    ],
  },
  {
    id: "databases",
    title: "Databases",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "Prisma",
      "Eloquent",
      "Django ORM",
    ],
  },
  {
    id: "devops",
    title: "DevOps & Tools",
    items: [
      "Docker",
      "Nginx",
      "Turborepo",
      "AWS S3",
      "VPS & server management",
      "cPanel",
      "Git",
      "GitHub",
      "Postman",
    ],
  },
  {
    id: "integrations",
    title: "Integrations",
    items: [
      "Telegram Bots & Mini Apps",
      "Payment gateways (Chapa, Telebirr)",
      "Third-party REST APIs",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Experience (newest first)                                           */
/* ------------------------------------------------------------------ */

export const experience: Role[] = [
  {
    company: "Super SGS Trading",
    title: "Full Stack Developer & Technical Lead",
    location: "Addis Ababa (Hybrid)",
    start: "Sep 2026",
    end: "Present",
    bullets: [
      "As technical lead, own the architecture, development, code reviews and deployment of the Beleqet product suite: a jobs platform, an e-commerce marketplace, a payment rail and mobile apps.",
      "Lead development of [Beleqet Jobs](https://beleqetjobs.com), serving 7,000+ users and 12,000+ job listings.",
      "Built [Beleqet Bazar](https://beleqetbazar.com), an e-commerce marketplace where vetted sellers offer products, vehicles, property, food delivery, lodging, event bookings and rentals.",
      "Built [Beleqet Pay](https://beleqetpay.com), a central payment rail connecting Beleqet Jobs and Bazar to Chapa and Telebirr, designed to extend to direct bank integrations.",
      "Shipped Expo (React Native) apps on Google Play, plus Telegram Bots and Mini Apps for job alerts, invite-and-earn referrals and user challenges.",
    ],
  },
  {
    company: "Meri Technologies",
    title: "Full Stack Developer",
    location: "Addis Ababa",
    start: "Dec 2025",
    end: "Present",
    bullets: [
      "Develop multi-tenant SaaS and e-commerce products in a team, using a Turborepo monorepo with Next.js and NestJS.",
      "Developed [AbayMart](https://abbaymart.com), a multi-vendor marketplace with verified vendors, 10+ product categories, Telebirr and cash-on-delivery payments, and Android and iOS apps.",
      "Built [Abay Stock](https://abbaystock.com), a multi-store SaaS platform for inventory and stock management.",
      "Built the [Andromeda Properties](https://andromedapropertiesplc.com) real estate platform, with property search by location, type and price, a map view, enquiry forms, and English, Amharic and Arabic support.",
    ],
  },
  {
    company: "Nile Tech Solutions",
    title: "Backend Developer Intern",
    location: "Addis Ababa",
    start: "Nov 2024",
    end: "Apr 2025",
    bullets: [
      "Built a [Public Safety and Emergency System](https://github.com/ahmeddin12/public-safety-system) end to end (React, Node.js, Express, PostgreSQL), connecting citizens, emergency responders and dispatchers.",
      "Developed one-click emergency alerts with location sharing and real-time responder–dispatcher coordination using Socket.io.",
      "Built incident tracking from alert to resolution and a commander dashboard that assigns tasks by responder availability and proximity.",
      "Implemented JWT authentication and role-based access control for citizens, responders and admins.",
    ],
  },
  {
    company: "Ministry of Innovation and Technology (MInT)",
    title: "Web Developer Intern",
    location: "Addis Ababa",
    start: "Jul 2024",
    end: "Sep 2024",
    bullets: [
      "Helped develop a Record Management System in PHP and MySQL that digitised document access and approval workflows.",
      "Developed backend APIs and integrated them with the frontend as part of an Agile team.",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Selected work (in display order)                                    */
/* Covers: public/images/projects/<slug>/cover.webp (1440×900 at 2x).  */
/* Optional phone shot: public/images/projects/<slug>/mobile.webp.     */
/* PNG or JPG work too.                                                */
/* ------------------------------------------------------------------ */

export const projects: Project[] = [
  {
    slug: "abaymart",
    name: "AbayMart",
    layout: "flagship",
    description:
      "A multi-vendor marketplace where verified vendors sell across 10+ product categories, with Telebirr and cash-on-delivery payments and apps for Android and iOS.",
    highlights: [
      "Built B2B (wholesale) support for business buyers",
      "Multi-vendor storefronts with verified vendors",
      "Web, Android and iOS from one Turborepo monorepo",
    ],
    stack: ["Next.js", "NestJS", "Turborepo"],
    platforms: ["web", "android", "ios"],
    links: [{ kind: "live", href: "https://abbaymart.com" }],
  },
  {
    slug: "beleqet-jobs",
    name: "Beleqet Jobs",
    layout: "flagship",
    description:
      "A jobs and freelance platform where employers post roles and projects, freelancers work under escrow-protected contracts, and job seekers get matched openings and alerts on Telegram.",
    highlights: [
      "7,000+ users and 12,000+ job listings",
      "Escrow-protected freelance contracts with wallet payouts",
      "Telegram bot and Mini App for job alerts and posting",
    ],
    stack: ["Next.js", "NestJS", "PostgreSQL", "Prisma"],
    platforms: ["web", "android", "telegram"],
    links: [{ kind: "live", href: "https://beleqetjobs.com" }],
  },
  {
    slug: "birr-rail",
    name: "Birr Rail",
    layout: "flagship",
    description:
      "A payment orchestration platform for Ethiopian providers. Merchants integrate once, and Birr Rail handles payments, webhooks, a double-entry ledger and reconciliation.",
    highlights: [
      "1,390+ automated tests, plus load and chaos testing",
      "Idempotent payments and signature-verified webhooks",
      "Sandbox only: never moves real money",
    ],
    stack: ["NestJS", "Next.js", "PostgreSQL", "Prisma", "Docker"],
    platforms: ["web"],
    links: [
      { kind: "github", href: "https://github.com/ahmeddin12/birr-rail" },
    ],
    caseStudy: "birr-rail",
    frameLabel: "Birr Rail · sandbox",
    coverAlt:
      "Birr Rail cover: the sandbox Merchant Console and a demo shop, next to key reliability results",
    // 16:9 artwork: keep the title on the left, let the windows run off the right.
    coverPosition: "left top",
  },
  {
    slug: "beleqet-bazar",
    name: "Beleqet Bazar",
    layout: "card",
    description:
      "A marketplace where vetted sellers offer products, vehicles, property, food delivery, lodging, event bookings and rentals, all in one place and priced in birr.",
    stack: ["Next.js", "NestJS", "PostgreSQL"],
    platforms: ["web", "android"],
    links: [{ kind: "live", href: "https://beleqetbazar.com" }],
  },
  {
    slug: "andromeda",
    name: "Andromeda Properties",
    layout: "card",
    description:
      "A real estate platform with property search by location, type and price, a map view and enquiry forms, available in English, Amharic and Arabic.",
    stack: ["Next.js", "NestJS", "Turborepo"],
    platforms: ["web"],
    links: [{ kind: "live", href: "https://andromedapropertiesplc.com" }],
  },
  {
    slug: "abay-stock",
    name: "Abay Stock",
    layout: "card",
    description:
      "A multi-store SaaS that helps businesses manage inventory, sales and customer credit across all their shops.",
    stack: ["Next.js", "NestJS", "Turborepo"],
    platforms: ["web"],
    links: [{ kind: "live", href: "https://abbaystock.com" }],
  },
  {
    slug: "beleqet-pay",
    name: "Beleqet Pay",
    layout: "card",
    description:
      "A payment platform that combines checkout, an API and a ledger, connecting Beleqet products to Telebirr, CBE Birr and Chapa.",
    stack: ["Next.js", "NestJS", "PostgreSQL"],
    platforms: ["web", "android"],
    links: [{ kind: "live", href: "https://beleqetpay.com" }],
  },
  // Hidden for now. Uncomment to show them again.
  // {
  //   slug: "restoran",
  //   name: "Restoran",
  //   layout: "card",
  //   description:
  //     "A restaurant app where customers browse the menu, order, pay with PayPal and leave reviews, with an admin panel and automated deployment through GitHub Actions.",
  //   stack: ["Laravel", "PHP", "MySQL"],
  //   platforms: ["web"],
  //   links: [
  //     { kind: "live", href: "https://myre.page.gd" },
  //     { kind: "github", href: "https://github.com/ahmeddin12/Restoran" },
  //   ],
  // },
  // {
  //   slug: "signalist",
  //   name: "Signalist",
  //   layout: "compact",
  //   badge: "learning project",
  //   description:
  //     "A stock tracker with watchlists and price alerts, built as a learning project to practise Next.js and background workflows with Inngest.",
  //   stack: ["Next.js", "TypeScript", "Inngest"],
  //   platforms: ["web"],
  //   links: [
  //     {
  //       kind: "live",
  //       href: "https://signalist-stock-tracker-app-swart.vercel.app",
  //     },
  //     {
  //       kind: "github",
  //       href: "https://github.com/ahmeddin12/Signalist-stock_tracker_app",
  //     },
  //   ],
  // },
];

/* ------------------------------------------------------------------ */
/* Case studies: page header data. Bodies are in projects/<slug>.mdx.  */
/* ------------------------------------------------------------------ */

export const caseStudies: CaseStudy[] = [
  {
    slug: "birr-rail",
    name: "Birr Rail",
    summary:
      "Payment orchestration platform for Ethiopian providers: merchants integrate once through one API for payments, webhooks, a double-entry ledger and reconciliation.",
    stack: ["NestJS", "Next.js", "PostgreSQL", "Prisma", "Docker"],
    badge: "sandbox only",
    context: "Personal project · never moves real money",
    notice:
      "Sandbox-only portfolio project. It never moves real money; live use would need provider approval and regulatory review.",
    links: [
      {
        kind: "github",
        label: "GitHub",
        href: "https://github.com/ahmeddin12/birr-rail",
      },
    ],
  },
];
