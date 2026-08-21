import type { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "ledger-ai",
    title: "Ledger",
    category: "Artificial Intelligence",
    summary:
      "An AI-assisted personal finance tool that turns raw bank exports into a clean, categorised ledger you can actually reason about.",
    overview:
      "Ledger is a privacy-first personal finance tool that ingests messy bank CSV exports and produces a structured, categorised ledger. A small on-device classification pipeline handles the tedious sorting; a clean interface keeps the human in control of the edge cases.",
    role: "Sole designer & engineer",
    year: 2025,
    status: "In progress",
    stack: ["Next.js", "TypeScript", "Python", "scikit-learn", "DuckDB", "Tailwind"],
    featured: true,
    cover: {
      src: "/images/projects/ledger-ai-cover.svg",
      alt: "Ledger cover — an abstract editorial composition of aligned ledger rules in warm neutrals.",
      ratio: "16/10",
    },
    links: [{ label: "GitHub", href: "https://github.com/deniscercasin" }],
    problem:
      "Personal finance apps either demand full bank access or bury you in manual data entry. I wanted something that respected privacy, worked from plain exports, and did the boring categorisation without pretending to be a financial advisor.",
    context:
      "Built over a semester alongside a data-mining course. The constraint that shaped everything: no raw transaction data should ever leave the machine, which ruled out most hosted-model approaches and forced a lean, local pipeline.",
    process: [
      {
        heading: "From spreadsheet to model",
        body: [
          "I started by hand-labelling a few hundred of my own transactions to understand the real distribution of categories — groceries and transport dominate, but the long tail of one-off merchants is where a naive classifier falls apart.",
          "Rather than reach for a large model, I trained a compact TF-IDF + linear classifier on merchant strings. It runs in milliseconds, is fully explainable, and — crucially — can be retrained on-device as the user corrects it.",
        ],
        list: [
          "Merchant-string normalisation to collapse noisy variants",
          "Confidence thresholds that route uncertain rows to human review",
          "Per-user correction loop that quietly improves accuracy over time",
        ],
      },
      {
        heading: "Designing for trust, not automation",
        body: [
          "The interface never hides an automated decision. Every categorised row shows its confidence, and low-confidence rows surface first. The goal was a tool that feels like a capable assistant, not a black box making claims about your money.",
        ],
      },
    ],
    research: [
      "Interviewed six students about how they currently track spending — most had abandoned an app within a month.",
      "Benchmarked the linear classifier against a fine-tuned transformer; the accuracy gap (3.1%) did not justify the privacy and latency cost.",
      "Studied Stripe and Copilot Money for how they present financial data without overwhelming.",
    ],
    decisions: [
      {
        title: "Local-first over cloud sync",
        detail:
          "All parsing and inference run in the browser or a local Python process. Sync is opt-in and encrypted. This closed off some convenience features but made the privacy promise real.",
      },
      {
        title: "Explainable model over marginal accuracy",
        detail:
          "A linear model I could inspect beat a black box I could not — especially for a domain where a wrong guess erodes trust instantly.",
      },
      {
        title: "Human-in-the-loop by default",
        detail:
          "Corrections are a first-class interaction, not an error state. The system is designed to be taught.",
      },
    ],
    implementation: [
      {
        heading: "The pipeline",
        body: [
          "Exports are parsed with a tolerant CSV reader that handles the wildly different formats banks produce. Rows land in an in-browser DuckDB instance for fast local querying, which made the analytics views feel instant even over years of data.",
          "The classifier ships as a small serialised model; inference happens client-side. A thin Python service exists only for the heavier retraining step.",
        ],
      },
    ],
    outcomes: [
      "92% categorisation accuracy on my own two years of transactions after one correction pass.",
      "Sub-100ms inference for a full year of data on a mid-range laptop.",
      "Currently dogfooding monthly; a small closed beta is planned.",
    ],
    lessons: [
      "The hardest part of an AI product is rarely the model — it is designing the moments where the model is wrong.",
      "Explainability is a feature users feel even when they never open the explanation.",
      "Local-first is a real design constraint, not just an engineering one; it changes what the product can promise.",
    ],
    gallery: [
      {
        src: "/images/projects/ledger-ai-1.svg",
        alt: "Ledger interface — categorised transaction rows with inline confidence indicators.",
        caption: "Low-confidence rows surface first, each with its confidence shown inline.",
        ratio: "16/10",
      },
      {
        src: "/images/projects/ledger-ai-2.svg",
        alt: "Ledger analytics — a restrained monthly spending breakdown.",
        caption: "Analytics stay deliberately quiet: a few numbers that matter, no dashboard noise.",
        ratio: "16/10",
      },
    ],
  },

  {
    slug: "atlas-course-planner",
    title: "Atlas",
    category: "Product",
    summary:
      "A course-planning tool that helps Business Informatics students map degree requirements to a realistic multi-semester plan.",
    overview:
      "Atlas turns a dense, PDF-bound degree catalogue into an interactive planner. Students drag courses across semesters and immediately see whether prerequisites, credit loads, and requirement groups still hold — replacing a spreadsheet ritual most people dread.",
    role: "Product lead & frontend engineer (team of 3)",
    year: 2024,
    status: "Live",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind", "Figma"],
    featured: true,
    cover: {
      src: "/images/projects/atlas-course-planner-cover.svg",
      alt: "Atlas cover — an editorial grid suggesting a multi-semester planning board.",
      ratio: "16/10",
    },
    links: [{ label: "Case study", href: "/projects/atlas-course-planner" }],
    problem:
      "Every semester, students rebuild the same fragile spreadsheet to check they can actually graduate on time. Prerequisites are buried in a PDF, and one wrong assumption cascades across two years of planning.",
    context:
      "A semester project for a software-engineering course, scoped as a real product rather than a demo. We had eight weeks, three people, and access to the actual degree catalogue as our data source.",
    process: [
      {
        heading: "Modelling the curriculum",
        body: [
          "The unglamorous core was a clean data model: courses, credit values, requirement groups, and a prerequisite graph. Once that graph was correct, most of the product's value fell out of it almost for free.",
          "I owned the frontend and the interaction model; a teammate owned the parser that lifted structured data out of the catalogue; the third handled the API and persistence.",
        ],
      },
      {
        heading: "Making constraints legible",
        body: [
          "The insight was to make rules visible while planning, not after. Drag a course into a semester where its prerequisite is unmet and it dims with a plain-language reason. Validation became a live, ambient thing instead of a submit-time verdict.",
        ],
      },
    ],
    research: [
      "Collected 14 real student spreadsheets to understand the mental models people had already invented.",
      "Ran two rounds of hallway testing; the drag interaction needed clearer 'why is this blocked' feedback after round one.",
    ],
    decisions: [
      {
        title: "Graph-driven validation",
        detail:
          "Prerequisites are a directed graph, so validation is a graph traversal, not a pile of if-statements. New rules became data, not code.",
      },
      {
        title: "Optimistic, reversible edits",
        detail:
          "Every drag is instant and undoable. Planning is exploratory, so the UI had to make experimentation cheap.",
      },
    ],
    implementation: [
      {
        heading: "Frontend & data",
        body: [
          "The board is a React drag-and-drop surface with a normalised client store; validation runs locally against the prerequisite graph so feedback is immediate. Plans persist to Postgres via Prisma, and shareable read-only links let advisors review a plan without an account.",
        ],
      },
    ],
    outcomes: [
      "Adopted informally by ~40 students in its first semester.",
      "Cut a typical planning session from an evening to under fifteen minutes in user tests.",
      "Top-graded project; the parser approach was reused by a later cohort.",
    ],
    lessons: [
      "A correct data model is worth more than any amount of interface polish layered on a wrong one.",
      "Shipping to real classmates surfaced edge cases no rubric ever would have.",
      "Working in a team of three taught me to make interfaces — between people's code — as clean as the ones on screen.",
    ],
    gallery: [
      {
        src: "/images/projects/atlas-course-planner-1.svg",
        alt: "Atlas planning board with courses arranged across semester columns.",
        caption: "The planning board: drag a course, see constraints resolve in real time.",
        ratio: "16/10",
      },
    ],
  },

  {
    slug: "signal-support-ai",
    title: "Signal",
    category: "Artificial Intelligence",
    summary:
      "A retrieval-augmented assistant that answers internal support questions from a company's own documentation, with citations.",
    overview:
      "Signal is a retrieval-augmented question-answering system built during an internship. It grounds every answer in the company's real documentation and refuses to answer when the evidence is thin — a deliberate stance against confident fabrication.",
    role: "AI engineering intern",
    year: 2025,
    status: "Completed",
    stack: ["Python", "FastAPI", "LangChain", "pgvector", "Claude API", "React"],
    featured: true,
    cover: {
      src: "/images/projects/signal-support-ai-cover.svg",
      alt: "Signal cover — abstract lines converging to suggest retrieval and grounding.",
      ratio: "16/10",
    },
    problem:
      "The support team answered the same questions repeatedly, and the answers lived scattered across a wiki, a handbook, and people's heads. A naive chatbot would hallucinate confidently — worse than no tool at all.",
    context:
      "A twelve-week internship project. I was given the documentation corpus, a quality bar ('never invent policy'), and freedom over the approach.",
    process: [
      {
        heading: "Grounding first",
        body: [
          "The whole system is organised around citations. Documents are chunked, embedded, and stored in pgvector; answers are generated only from retrieved passages and always link back to their sources.",
          "I spent most of my time on retrieval quality and on the refusal behaviour — teaching the system to say 'I don't have a confident answer' when retrieval scores were weak.",
        ],
        list: [
          "Semantic chunking that respects document structure",
          "Hybrid retrieval (dense + keyword) for acronym-heavy internal text",
          "An evaluation set of 120 real questions with graded answers",
        ],
      },
    ],
    research: [
      "Built a 120-question evaluation set from real support tickets and scored answers on faithfulness, not just plausibility.",
      "Compared chunking strategies; structure-aware chunking beat fixed windows on faithfulness by a clear margin.",
    ],
    decisions: [
      {
        title: "Faithfulness over coverage",
        detail:
          "I tuned the system to abstain rather than guess. A tool that is trustworthy 90% of the time and honest about the rest beat one that always answered.",
      },
      {
        title: "Citations as the primary UI",
        detail:
          "Every claim is a link. Reviewers could verify in one click, which is what earned the team's trust.",
      },
    ],
    implementation: [
      {
        heading: "Serving",
        body: [
          "A FastAPI service handles retrieval and generation; the model layer is provider-agnostic behind a thin interface so the underlying LLM can be swapped. A small React panel surfaces answers with inline citations and a visible confidence state.",
        ],
      },
    ],
    outcomes: [
      "Answered 78% of a held-out question set faithfully, abstaining cleanly on most of the rest.",
      "Reduced repeat questions in the pilot channel noticeably over the internship.",
      "Handed off with documentation and an evaluation harness the team still runs.",
    ],
    lessons: [
      "In applied AI, the evaluation set is the product. Everything improved once I could measure faithfulness.",
      "A well-designed refusal is a feature, and users respect it more than a confident wrong answer.",
    ],
    gallery: [
      {
        src: "/images/projects/signal-support-ai-1.svg",
        alt: "Signal answer panel showing a grounded response with inline citations.",
        caption: "Every claim links to its source; low-evidence questions get an honest abstention.",
        ratio: "16/10",
      },
    ],
  },

  {
    slug: "facet-design-system",
    title: "Facet",
    category: "Design",
    summary:
      "A small, opinionated design system and component library — the typographic and token foundation behind my recent work.",
    overview:
      "Facet is a compact design system built to give personal projects a consistent, editorial foundation. It codifies tokens, a type scale, and a set of accessible React components so that starting a new project is a matter of composition, not reinvention.",
    role: "Designer & engineer",
    year: 2024,
    status: "Live",
    stack: ["React", "TypeScript", "Tailwind", "Figma", "Storybook"],
    featured: false,
    cover: {
      src: "/images/projects/facet-design-system-cover.svg",
      alt: "Facet cover — a specimen-style arrangement of type and tokens.",
      ratio: "16/10",
    },
    problem:
      "Every new project restarted the same foundational decisions — colour, spacing, type — slightly differently, and the drift showed. I wanted one considered foundation I could trust.",
    context:
      "An ongoing personal system, refined across several projects rather than built in one sprint.",
    decisions: [
      {
        title: "Tokens as the single source of truth",
        detail:
          "Colour, type, spacing, and motion live as tokens shared between Figma and code, so design and implementation cannot drift apart.",
      },
      {
        title: "Accessibility built in, not bolted on",
        detail:
          "Focus states, contrast, and keyboard behaviour are part of each component's definition, not a later audit.",
      },
    ],
    outcomes: [
      "Three subsequent projects started from Facet instead of a blank file.",
      "The token layer made a full visual retheme a one-file change.",
    ],
    lessons: [
      "A design system is only as good as the constraints it makes comfortable to follow.",
      "Documenting the 'why' behind a token matters more than the token's value.",
    ],
    gallery: [
      {
        src: "/images/projects/facet-design-system-1.svg",
        alt: "Facet type specimen showing the editorial type scale.",
        caption: "The type scale, shown as a specimen.",
        ratio: "16/10",
      },
    ],
  },

  {
    slug: "marketpulse",
    title: "Marketpulse",
    category: "Business",
    summary:
      "A market-analysis case study translating a messy dataset into a clear go/no-go recommendation for a fictional product launch.",
    overview:
      "Marketpulse is a business-analytics case study: a structured analysis that takes a noisy market dataset and turns it into a defensible product recommendation. It sits at the seam between data work and business judgement — the space Business Informatics is meant to occupy.",
    role: "Analyst",
    year: 2024,
    status: "Completed",
    stack: ["Python", "pandas", "SQL", "Tableau", "Excel"],
    featured: false,
    cover: {
      src: "/images/projects/marketpulse-cover.svg",
      alt: "Marketpulse cover — an editorial arrangement of quiet chart forms.",
      ratio: "16/10",
    },
    problem:
      "Given a raw market dataset, decide whether a fictional company should enter a segment — and make the reasoning legible enough to defend to non-technical stakeholders.",
    context: "A graded business-analytics assignment reframed as a real decision memo.",
    outcomes: [
      "A clear go/no-go recommendation backed by segmentation and a simple sensitivity analysis.",
      "Presented as a one-page memo plus an appendix — the format executives actually read.",
    ],
    lessons: [
      "The analysis is only half the work; the other half is making a technical argument a business audience will trust.",
      "A single well-chosen chart often beats a dashboard of twelve.",
    ],
  },

  {
    slug: "kern-reader",
    title: "Kern",
    category: "Software Engineering",
    summary:
      "A distraction-free reading experiment focused on typography, rhythm, and the craft of long-form text on screen.",
    overview:
      "Kern is a small reading app built to explore how far careful typography can carry a reading experience. No accounts, no feed — just well-set text, considered measure, and a few controls that respect the reader.",
    role: "Designer & engineer",
    year: 2023,
    status: "Archived",
    stack: ["React", "TypeScript", "CSS"],
    featured: false,
    experiment: true,
    cover: {
      src: "/images/projects/kern-reader-cover.svg",
      alt: "Kern cover — a single elegant column of set text.",
      ratio: "16/10",
    },
    lessons: [
      "Constraints — one column, one job — produced a more finished thing than ambition would have.",
    ],
  },

  {
    slug: "grid-playground",
    title: "Grid",
    category: "Design",
    summary:
      "A weekend playground for CSS grid and editorial layout systems — where a lot of the ideas in this site were first tried.",
    overview:
      "Grid is a small sandbox for experimenting with editorial layout systems in CSS: asymmetric columns, baseline rhythm, and responsive behaviour that adapts structure rather than just shrinking it.",
    role: "Designer & engineer",
    year: 2023,
    status: "Archived",
    stack: ["HTML", "CSS"],
    featured: false,
    experiment: true,
    cover: {
      src: "/images/projects/grid-playground-cover.svg",
      alt: "Grid cover — an abstract modular grid.",
      ratio: "16/10",
    },
    lessons: ["Playgrounds are where a personal visual language quietly forms."],
  },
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
