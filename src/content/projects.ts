import type { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "room-of-horror",
    title: "Room of Horror",
    category: "Software Engineering",
    summary:
      "A VR “room of horrors” where nursing trainees hunt for care errors in a virtual hospital room, while an instructor configures and monitors each session live from the browser.",
    overview:
      "Room of Horror turns a traditional nursing-safety exam into an immersive VR exercise: trainees search a deliberately mis-set-up hospital room for hazards, scored by a weighted, criticality-gated evaluation engine. It’s a five-part system — a Unity VR/desktop client, a TypeScript Express + PostgreSQL backend with real-time WebSockets, and a React instructor dashboard — built around the idea that “no patient is standard,” with six diverse patient profiles that change what counts as an error.",
    role: "Lead developer (7-person student team)",
    year: 2026,
    status: "Completed",
    stack: [
      "Unity",
      "C#",
      "XR Interaction Toolkit",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Socket.IO",
      "React",
    ],
    featured: true,
    cover: {
      src: "/images/projects/room-of-horror-cover.jpg",
      alt: "The virtual hospital room in Room of Horror, with a patient in bed, monitors, and a mobile care trolley.",
      ratio: "16/10",
    },
    links: [
      { label: "GitHub", href: "https://github.com/DenisCercasin/Room-of-Horror" },
      { label: "Documentation", href: "https://deniscercasin.github.io/Room-of-Horror/" },
    ],
    problem:
      "Nursing trainees traditionally learn to spot patient-safety hazards through written exams or risky real-world practice. There’s no safe, repeatable, measurable way to train the “spot the danger at a glance” skill — especially across patients of differing age, body, language, and background.",
    context:
      "A Software Engineering Project module at HWR Berlin, summer semester 2026, developed with Bundeswehrkrankenhaus Berlin as application partner and building on an earlier 1.0. I owned roughly three quarters of the commits across a team of seven.",
    process: [
      {
        heading: "Diversity as first-class data",
        body: [
          "The defining decision was to treat patient diversity as data rather than cosmetics. Six patient profiles each carry their own master data, avatar, and patient-specific error scenarios, so the same physical room teaches different lessons depending on who’s in the bed.",
          "An in-VR patient file — a multi-page clipboard — embeds documentation errors and decision dialogs, like calling an interpreter or resolving an allergy conflict, so the hazards aren’t only physical props.",
        ],
        list: [
          "Six patient profiles, each with distinct error scenarios",
          "32 catalogued errors scored by severity (1–5)",
          "Accessibility: color-vision simulation modes and teleport locomotion",
        ],
      },
      {
        heading: "A live instructor loop",
        body: [
          "A game code links a browser session to a headset session. From a web console the instructor picks a patient, selects errors, and sets a mistake budget; a WebSocket layer streams found errors and mistakes back to them in real time. After the round, a dashboard summarises the score, breaks it down by category, and generates trainer feedback.",
        ],
      },
    ],
    decisions: [
      {
        title: "Weighted, criticality-gated scoring",
        detail:
          "Rather than a flat point tally, a dedicated evaluation pipeline scores each error by severity and applies a hard “critical” gate — missing a critical finding fails an otherwise-passing round. Scoring and feedback generation are separate stages.",
      },
      {
        title: "One interaction layer, two input modes",
        detail:
          "The same game runs in VR and in a plain desktop mode (mouse + keyboard), with error-interaction logic decoupled from the input modality. That made the project testable and demoable without a headset.",
      },
    ],
    implementation: [
      {
        heading: "Architecture",
        body: [
          "A monorepo separates the Unity client, the Node/Express/TypeScript API, the React dashboard, 3D model sources, and a Jekyll docs site. The backend is domain-partitioned (database, endpoints, evaluation, schemas, websocket, email) with config validated at startup via Zod and secrets kept in environment files.",
          "Data flows: instructor (React) ↔ REST + Socket.IO ↔ Express/PostgreSQL ↔ Unity client, with a room configurator on the Unity side rebuilding the physical room per selected patient and errors.",
        ],
      },
    ],
    outcomes: [
      "Delivered all eight goals of the signed target agreement (MUST 2/2, SHOULD 2/2, COULD 4/4).",
      "Shipped 6 patient profiles and 32 severity/criticality-weighted errors, with live instructor monitoring and generated post-round feedback.",
      "Handed off toward a real-world practice test with nursing trainees at the partner hospital.",
    ],
    lessons: [
      "Designing one interaction layer to serve both VR and mouse-and-keyboard kept the project testable and demoable without a headset.",
      "Modeling diversity as first-class data, rather than cosmetic avatars, is what let the same room teach different lessons.",
    ],
    gallery: [
      {
        src: "/images/projects/room-of-horror-instructor.jpg",
        alt: "The instructor web console showing patient selection — six profiles including Lina, Alex, Julia, Fatima, Daniel and Carlos — with Carlos García's master data.",
        caption:
          "The instructor console: choose one of six patient profiles (or a random patient), each with its own master data and error scenarios.",
        ratio: "4/5",
      },
      {
        src: "/images/projects/room-of-horror-room.jpg",
        alt: "A wide view of the virtual hospital room from the doorway — a bed by the window, wheelchair, rollator, monitors and care trolley.",
        caption:
          "The room the trainee searches — deliberately set up with hazards to find, playable in VR or in desktop mode.",
        ratio: "16/10",
      },
    ],
  },

  {
    slug: "aog-moldova",
    title: "AOG Moldova",
    category: "Software Engineering",
    summary:
      "A production landing site for 24/7 emergency aviation-parts logistics in Moldova, with a trilingual interface and a serverless quote form that routes urgent requests straight to the ops team.",
    overview:
      "AOG Moldova is a single-page site for UniversCargo’s Aircraft-on-Ground logistics service at Chișinău airport, where getting a spare part moving is measured in minutes. It’s a static HTML page with a Netlify function behind the quote form, wiring every contact channel — phone, WhatsApp, Telegram, Viber, email — into the shortest path between a stranded operator and a response. The whole thing ships as one HTML file plus one serverless email handler, with an EN/RO/RU interface and no build step.",
    role: "Sole designer & engineer",
    year: 2026,
    status: "Live",
    stack: ["HTML", "JavaScript", "Tailwind CSS", "Netlify Functions", "Node.js", "Resend"],
    featured: true,
    cover: {
      src: "/images/projects/aog-moldova-cover.png",
      alt: "AOG Moldova cover — an editorial composition suggesting fast aviation logistics.",
      ratio: "16/10",
    },
    links: [
      { label: "Live site", href: "https://aog.md" },
      { label: "GitHub", href: "https://github.com/DenisCercasin/AOG" },
    ],
    problem:
      "When an aircraft is grounded, the operator needs to reach a logistics team immediately and submit shipment details with as little friction as possible. This site is that entry point — a fast-loading page that surfaces available services and collapses the request into one form or one tap-to-call.",
    context:
      "Production work for a real business (UniversCargo). Recent commit history shows real hardening: Netlify form wiring, Resend domain setup, a Telegram integration, email-copy iterations, and SEO/security work.",
    decisions: [
      {
        title: "Zero build, single file",
        detail:
          "Tailwind is loaded from CDN and all styles and scripts are inlined, so the “app” is one deployable HTML file plus one function. For a page whose entire job is a fast contact path, no framework earned its weight.",
      },
      {
        title: "Bilingual-by-role email flow",
        detail:
          "One serverless function fires two emails: a Russian-language inquiry to the ops team with the customer set as reply-to, and an English auto-confirmation to the customer — a deliberate audience split.",
      },
    ],
    implementation: [
      {
        heading: "Static-first, one dynamic seam",
        body: [
          "The frontend is a single hand-written index.html with inline styles, inline Tailwind config, and vanilla JS handling i18n, scroll reveals, and form submission. The only dynamic piece is a Netlify Function that receives the form POST, parses JSON, and fires two Resend emails. Secrets come from environment variables; there’s no database and no state beyond the current language.",
        ],
      },
    ],
    outcomes: [
      "Shipped and live in production at aog.md, with the quote form wired to a working Resend-backed email pipeline.",
      "Trilingual (EN/RO/RU) reach for a Moldovan/CIS audience, implemented without an i18n framework.",
      "SEO and social-share metadata in place for discoverability on AOG-related searches.",
    ],
    lessons: [
      "For a page whose whole job is a fast contact path, a zero-build single-file approach plus one serverless function was enough — no framework earned its weight here.",
    ],
  },

  {
    slug: "personal-portfolio",
    title: "Personal Portfolio",
    category: "Design",
    summary:
      "A typography-led personal portfolio on Next.js 15 and Tailwind v4, with content fully separated from presentation and every visual decision reduced to a single token file.",
    overview:
      "An editorial portfolio built to feel restrained and deliberate rather than showy. Content lives as typed data objects that drive routes, sitemap, and related links automatically, and the entire design system is one file of CSS tokens — so both the writing and the look change in one place, not scattered through markup. (This site.)",
    role: "Sole designer & engineer",
    year: 2026,
    status: "In progress",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    featured: false,
    cover: {
      src: "/images/projects/personal-portfolio-cover.png",
      alt: "Personal Portfolio cover — a specimen-style arrangement of editorial type.",
      ratio: "16/10",
    },
    links: [{ label: "GitHub", href: "https://github.com/deniscercasin/personalwebsite" }],
    problem:
      "Most portfolio templates tangle content into markup and scatter styling across components, so every edit is archaeology. This one treats the site as a small product: typed content as the source of truth, a single-file design system, and reusable case-study and article templates.",
    context:
      "A personal project extending a Figma foundation, structurally complete and typed but still pre-deploy.",
    decisions: [
      {
        title: "Content decoupled from presentation",
        detail:
          "Typed data objects (projects, articles, experience, site) drive routes, sitemap, and related links, so adding a project or article is a single data append rather than a markup edit.",
      },
      {
        title: "One-file design system",
        detail:
          "Every visual token — colour, fluid type scale, spacing, radii, shadows, motion — is defined once in globals.css under Tailwind v4’s @theme, so a full retheme is a single-file change.",
      },
    ],
    outcomes: [
      "A complete, statically-rendered site (six sections plus per-slug case-study and article templates) where adding an entry is a single data append.",
      "Accessibility and SEO handled at the source: reduced-motion support, ARIA-wired forms, Open Graph, sitemap/robots, and JSON-LD structured data.",
    ],
    lessons: [
      "Deferring an unavailable input by isolating it behind one file turned an unknown into a single-line reconciliation rather than a blocker — the decision that kept the build moving.",
    ],
  },
  
  {
    slug: "rent-tracker",
    title: "Rent Tracker",
    category: "Software Engineering",
    summary:
      "A full-stack Flask app that helps small landlords track apartments, tenants and monthly rent, and nudges them about unpaid months through automated Telegram and email reminders.",
    overview:
      "Rent Tracker is a rent-management web app built with a teammate for a full-stack module at HWR Berlin. It covers the everyday admin of a small landlord — apartments, tenants, agreements and per-month payments — and layers on a reminder system that computes which rents are still outstanding and pushes them out over Telegram or email on a schedule each user sets.",
    role: "Co-developer (team of 2)",
    year: 2025,
    status: "Completed",
    stack: [
      "Python",
      "Flask",
      "Jinja2",
      "SQLite",
      "APScheduler",
      "python-telegram-bot",
      "SendGrid",
    ],
    featured: true,
    cover: {
      src: "/images/projects/rent-tracker-cover.png",
      alt: "Rent Tracker cover — an editorial grid suggesting a rent-payment schedule.",
      ratio: "16/10",
    },
    links: [
      { label: "GitHub", href: "https://github.com/DenisCercasin/RentTracker" },
      { label: "Documentation", href: "https://deniscercasin.github.io/RentTracker/" },
    ],
    problem:
      "Small private landlords track rent in spreadsheets or memory and lose sight of which tenant has paid which month. Rent Tracker centralises that record and turns “did they pay?” into an automatic monthly reminder.",
    context:
      "A Full-Stack Web Development module at HWR Berlin, summer semester 2025 (the project ran April–July 2025). The two of us split the work fairly evenly across routes, the reminder service, and the integrations.",
    process: [
      {
        heading: "Computing what’s outstanding",
        body: [
          "The core logic isolates reminder computation in a single service: the unpaid-rent window is computed over a rolling range of months and cross-referenced against a set of already-paid (apartment, month) pairs for fast lookups. A nightly job then fans out to each user’s chosen channels.",
        ],
        list: [
          "CRUD for apartments, tenants, agreements and payments, scoped per user",
          "Signed, time-limited tokens for email confirmation and password reset",
          "Per-user reminder day and Telegram/email channel toggles",
        ],
      },
    ],
    decisions: [
      {
        title: "Channel-agnostic reminders",
        detail:
          "Delivery is driven by per-user flags (use_email / use_telegram) and a reminder-day field, so the same nightly job can fan out to either or both channels. A standalone Telegram bot polls a token-authenticated JSON API for users due today.",
      },
    ],
    outcomes: [
      "Delivered a working two-integration app (Telegram bot + SendGrid email) on a Flask/SQLite stack, with auth, email confirmation and token-based password reset.",
      "Completed and submitted on deadline with substantial documentation — architecture, data model, design decisions, three rounds of Figma iterations, and a user evaluation.",
    ],
    lessons: [
      "The persistence layer ended up split between SQLAlchemy for the user model and a hand-written raw-SQLite layer for everything else — convenient at the time, but an inconsistency I’d unify if I revisited it.",
      "Coursework scope meant shipping without an automated test suite or CI, which I’d treat as non-optional next time.",
    ],
  },

  {
    slug: "receipt-tracker",
    title: "Receipt Tracker",
    category: "Software Engineering",
    summary:
      "An Android app that scans paper receipts with on-device OCR, extracts and categorises the amount, and stores expenses in Firebase for monthly chart-based analysis.",
    overview:
      "Receipt Tracker is a Kotlin Android app that turns a photographed receipt into a categorised expense using ML Kit’s offline OCR and a set of regex and keyword rules, then syncs it to Firebase Firestore per user. Statistics screens break monthly spending down by category with pie and bar charts. Built solo for a university module, with categorisation deliberately tuned to local retailers rather than a generic model.",
    role: "Sole developer",
    year: 2025,
    status: "Completed",
    stack: [
      "Kotlin",
      "Android SDK",
      "ML Kit",
      "Firebase Auth",
      "Firestore",
      "MPAndroidChart",
    ],
    featured: false,
    cover: {
      src: "/images/projects/receipt-tracker-cover.svg",
      alt: "Receipt Tracker cover — an abstract arrangement suggesting a scanned receipt.",
      ratio: "16/10",
    },
    links: [{ label: "GitHub", href: "https://github.com/DenisCercasin/Receipt_Tracker" }],
    problem:
      "Manually logging everyday cash and card spending is tedious and error-prone. The app removes the typing step by reading the total straight off the receipt and filing it under a sensible category.",
    context:
      "An “App Development in Android” module at HWR Berlin, summer semester 2025, submitted 16 August 2025 as a feature-complete v1.0 with a signed release APK.",
    decisions: [
      {
        title: "On-device OCR, transparent parsing",
        detail:
          "All inference runs on-device via ML Kit. A currency-aware amount parser scans €/EUR lines first, normalises European number formatting, and only falls back to the largest number when no currency-tagged amount is found — with cloud persistence limited to Firestore.",
      },
      {
        title: "Localised, rule-based categories",
        detail:
          "Category detection is a transparent keyword lookup table tuned to local retailer names, deliberately localised rather than ML-based.",
      },
    ],
    outcomes: [
      "Delivered a working, feature-complete v1.0 with a signed release APK for submission.",
      "End-to-end scan → parse → confirm → store pipeline running fully on-device for OCR, with cloud persistence via Firestore.",
      "All planned scope completed: auth, scanning, OCR, auto-categorisation, manual entry, history, monthly charts, and edit/delete.",
    ],
  }
];

export const featuredProjects = projects.filter((p) => p.featured);
export const experiments = projects.filter((p) => p.experiment);
export const caseStudies = projects.filter((p) => !p.experiment);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getRelatedProjects(slug: string, count = 2): Project[] {
  const current = getProject(slug);
  if (!current) return projects.slice(0, count);
  const sameCategory = projects.filter(
    (p) => p.slug !== slug && p.category === current.category,
  );
  const others = projects.filter(
    (p) => p.slug !== slug && p.category !== current.category,
  );
  return [...sameCategory, ...others].slice(0, count);
}
