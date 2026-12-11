/**
 * All site copy lives here. Edit text in this file; components only render it.
 * Inline links in rich-text fields use markdown syntax: [label](https://...).
 */
import type {
  About,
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
  tagline:
    "I build e-commerce platforms, SaaS products and payment systems with TypeScript, React, Next.js and NestJS.",
  location: "Addis Ababa, Ethiopia",
  availability: "Available for new opportunities",
  workPreference: "open to remote",
  email: "ahmed01.dev@gmail.com",
  cvPath: "/cv/Ahmed_Mahmud_CV.pdf",
  photo: { src: "/images/ahmed.jpg", alt: "Portrait of Ahmed Mahmud" },
  prompt: { user: "ahmed", host: "addis" },
  // Used for search engines (structured data).
  school: "Haramaya University",
  spokenLanguages: ["Amharic", "English"],
  copyright: "© 2026 Ahmed Mahmud · Built with Next.js, deployed on Vercel",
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
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const about: About = {
  bio: [
    "I'm a full stack developer with 3 years of experience, based in Addis Ababa, Ethiopia. I specialise in TypeScript, React, Next.js and NestJS, and I also build production backends with Laravel and Django.",
    "I've built e-commerce marketplaces, SaaS platforms, payment systems and Telegram integrations used by thousands of people. I enjoy owning features end to end, from database and API design to fast, responsive interfaces, and I care about building systems that are reliable, well tested and simple to use.",
  ],
  facts: [
    { key: "location", value: "Addis Ababa, Ethiopia" },
    { key: "experience", value: "3 years" },
    { key: "focus", value: "Full stack · Payments · E-commerce · SaaS" },
    { key: "languages", value: "Amharic (native), English (fluent)" },
    { key: "education", value: "BSc Computer Science, Haramaya University" },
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
      "Expo (React Native)",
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
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export const projects: Project[] = [
  {
    slug: "birr-rail",
    name: "Birr Rail",
    summary:
      "Payment orchestration platform for Ethiopian providers: merchants integrate once through one API for payments, webhooks, a double-entry ledger and reconciliation.",
    stack: ["NestJS", "Next.js", "PostgreSQL", "Prisma", "Docker"],
    featured: true,
    hasCaseStudy: true,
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
    highlights: [
      "Idempotent payment creation, signature-verified webhooks with a state machine that blocks backward transitions, and a transactional outbox with retries and backoff.",
      "Append-only double-entry ledger enforced by a database trigger, with money stored as integer santim.",
      "1,390+ automated tests (735 end-to-end, 656 unit) against real Postgres, plus load, chaos and backup-restore tests.",
    ],
  },
  {
    slug: "beleqet",
    name: "Beleqet Suite",
    summary:
      "The Beleqet product suite: a jobs platform, an e-commerce marketplace, a payment rail and mobile apps, which I lead as technical lead.",
    stack: [
      "Next.js",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "Expo",
      "Telegram Bot API",
    ],
    featured: true,
    hasCaseStudy: true,
    badge: "company work",
    context: "Super SGS Trading · Technical lead",
    notice:
      "Company work at Super SGS Trading. This page covers public, user-facing features and my role only.",
    links: [
      { kind: "live", label: "Beleqet Jobs", href: "https://beleqetjobs.com" },
      {
        kind: "live",
        label: "Beleqet Bazar",
        href: "https://beleqetbazar.com",
      },
      { kind: "live", label: "Beleqet Pay", href: "https://beleqetpay.com" },
    ],
    highlights: [
      "[Beleqet Jobs](https://beleqetjobs.com): salaried jobs and freelance projects with escrow-protected payments, serving 7,000+ users and 12,000+ job listings.",
      "[Beleqet Bazar](https://beleqetbazar.com): marketplace where vetted sellers offer products, vehicles, property, food delivery, lodging, event bookings and rentals.",
      "[Beleqet Pay](https://beleqetpay.com): central payment rail connecting Jobs and Bazar to Chapa and Telebirr.",
      "Expo (React Native) apps on Google Play, plus Telegram Bots and Mini Apps for job alerts, referrals and challenges.",
    ],
  },
  {
    slug: "abay-suite",
    name: "Abay Suite",
    summary:
      "Multi-tenant SaaS and e-commerce products built in a team at Meri Technologies, in a Turborepo monorepo with Next.js and NestJS.",
    stack: ["Next.js", "NestJS", "Turborepo"],
    featured: true,
    hasCaseStudy: true,
    badge: "team project",
    context: "Meri Technologies · Full stack developer",
    notice:
      "Team project. I worked on these products as part of a team at Meri Technologies; this page covers public, user-facing features and my part in them.",
    links: [
      { kind: "live", label: "AbayMart", href: "https://abbaymart.com" },
      { kind: "live", label: "Abay Stock", href: "https://abbaystock.com" },
      {
        kind: "live",
        label: "Andromeda Properties",
        href: "https://andromedapropertiesplc.com",
      },
    ],
    highlights: [
      "[AbayMart](https://abbaymart.com): multi-vendor marketplace with verified vendors, 10+ product categories, Telebirr and cash-on-delivery payments, and Android and iOS apps.",
      "[Abay Stock](https://abbaystock.com): multi-store SaaS platform for inventory and stock management.",
      "[Andromeda Properties](https://andromedapropertiesplc.com): real estate platform with search by location, type and price, a map view, and English, Amharic and Arabic support.",
    ],
  },
  {
    slug: "navora",
    name: "Navora",
    summary:
      "Trip planner with GitHub sign-in, destinations you reorder by drag-and-drop on an interactive OpenStreetMap map, and image uploads.",
    stack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Auth.js",
      "Leaflet",
      "dnd-kit",
      "UploadThing",
    ],
    featured: false,
    hasCaseStudy: false,
    links: [
      {
        kind: "github",
        label: "GitHub",
        href: "https://github.com/ahmeddin12/navora",
      },
    ],
  },
  {
    slug: "school-management-system",
    name: "School Management System",
    summary:
      "Dashboards for admins, teachers and students: accounts, subjects, enrollment, grades, configurable grading rules, role-targeted notifications and charts.",
    stack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "NextAuth.js",
      "Recharts",
    ],
    featured: false,
    hasCaseStudy: false,
    links: [
      {
        kind: "github",
        label: "GitHub",
        href: "https://github.com/ahmeddin12/school-management-system",
      },
      {
        kind: "live",
        label: "Live",
        href: "https://school-management-system-navy-ten.vercel.app",
      },
    ],
  },
  {
    slug: "restoran",
    name: "Restoran",
    summary:
      "Restaurant web app with menu browsing, cart, PayPal checkout, ratings and reviews, plus a separate admin panel for foods, orders and payments.",
    stack: ["Laravel 10", "PHP 8", "MySQL", "Bootstrap", "GitHub Actions"],
    featured: false,
    hasCaseStudy: true,
    links: [
      {
        kind: "github",
        label: "GitHub",
        href: "https://github.com/ahmeddin12/Restoran",
      },
      { kind: "live", label: "Live", href: "https://myre.page.gd" },
    ],
  },
  {
    slug: "signalist",
    name: "Signalist",
    summary:
      "Stock market app with price tracking, alerts and watchlists, using Inngest workflows and AI (Gemini) features.",
    stack: ["Next.js", "TypeScript", "Inngest", "Gemini", "Nodemailer"],
    featured: false,
    hasCaseStudy: false,
    badge: "learning project",
    links: [
      {
        kind: "github",
        label: "GitHub",
        href: "https://github.com/ahmeddin12/Signalist-stock_tracker_app",
      },
      {
        kind: "live",
        label: "Live",
        href: "https://signalist-stock-tracker-app-swart.vercel.app",
      },
    ],
  },
];
