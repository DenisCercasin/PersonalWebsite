import type {
  Achievement,
  Certification,
  Language,
  SkillGroup,
  TimelineItem,
} from "./types";

export const education: TimelineItem[] = [
  {
    id: "edu-bsc",
    role: "BSc Business Informatics",
    organization: "TU Wien",
    location: "Vienna, Austria",
    start: "2022",
    end: "Present",
    summary:
      "A joint programme across computer science, information systems, and management — the deliberate seam between how software is built and why a business builds it.",
    highlights: [
      "Focus areas: software engineering, data science, and information management.",
      "Selected coursework: algorithms, databases, machine learning, business process management, and micro-economics.",
      "Consistently top-quartile; several projects carried forward by later cohorts.",
    ],
    kind: "education",
  },
  {
    id: "edu-exchange",
    role: "Exchange semester — Information Systems",
    organization: "Copenhagen Business School",
    location: "Copenhagen, Denmark",
    start: "2024",
    end: "2024",
    summary:
      "A semester abroad concentrating on digital product management and the economics of platforms.",
    highlights: [
      "Studied platform strategy, digital transformation, and product analytics.",
      "Team case competition — reached the departmental final.",
    ],
    kind: "education",
  },
];

export const experience: TimelineItem[] = [
  {
    id: "exp-ai-intern",
    role: "AI Engineering Intern",
    organization: "Northbound (fictional placement)",
    location: "Vienna, Austria",
    start: "2025",
    end: "2025",
    summary:
      "Built Signal, a retrieval-augmented internal support assistant grounded in company documentation, with a strong bias toward faithful answers over confident guesses.",
    highlights: [
      "Designed the retrieval and evaluation pipeline from a 120-question benchmark.",
      "Shipped a provider-agnostic model layer and an evaluation harness the team still runs.",
      "Presented outcomes to engineering and support leadership.",
    ],
    kind: "internship",
  },
  {
    id: "exp-working-student",
    role: "Working Student — Product & Data",
    organization: "Meridian Labs (fictional placement)",
    location: "Remote",
    start: "2024",
    end: "2025",
    summary:
      "Supported a small product team across analytics and lightweight frontend work — the practical middle ground between the business questions and the systems that answer them.",
    highlights: [
      "Turned ambiguous product questions into measurable analytics.",
      "Prototyped interface changes and shipped several to production.",
    ],
    kind: "experience",
  },
  {
    id: "exp-tutor",
    role: "Teaching Assistant — Introduction to Programming",
    organization: "TU Wien",
    location: "Vienna, Austria",
    start: "2023",
    end: "2024",
    summary:
      "Ran lab sessions and graded coursework for first-year students — where I learned that explaining a system clearly is its own engineering skill.",
    highlights: [
      "Supported ~30 students per cohort through weekly labs.",
      "Wrote supplementary notes that were adopted for the following year.",
    ],
    kind: "experience",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    label: "Engineering",
    items: [
      "TypeScript",
      "React & Next.js",
      "Node.js",
      "Python",
      "SQL / PostgreSQL",
      "REST & API design",
      "Git",
    ],
  },
  {
    label: "AI & Data",
    items: [
      "scikit-learn",
      "PyTorch (working)",
      "Retrieval-augmented generation",
      "LLM application design",
      "pandas & data wrangling",
      "Model evaluation",
    ],
  },
  {
    label: "Product & Design",
    items: [
      "Product discovery",
      "Figma",
      "Design systems",
      "Prototyping",
      "Interaction design",
      "Accessibility",
    ],
  },
  {
    label: "Business",
    items: [
      "Market & data analysis",
      "Business process modelling",
      "Requirements engineering",
      "Stakeholder communication",
    ],
  },
];

export const certifications: Certification[] = [
  { name: "Machine Learning Specialization", issuer: "DeepLearning.AI", year: "2024" },
  { name: "Google Data Analytics", issuer: "Google", year: "2023" },
  { name: "Scrum Fundamentals", issuer: "Scrum.org", year: "2023" },
];

export const achievements: Achievement[] = [
  {
    title: "Top-graded semester project",
    detail: "Atlas course planner — adopted informally by ~40 students.",
    year: "2024",
  },
  {
    title: "Case competition finalist",
    detail: "Departmental final, Copenhagen Business School exchange.",
    year: "2024",
  },
  {
    title: "Merit scholarship",
    detail: "Awarded for academic performance in the Business Informatics programme.",
    year: "2023",
  },
];

export const languages: Language[] = [
  { name: "English", level: "Fluent (C2)" },
  { name: "German", level: "Fluent (C1)" },
  { name: "Romanian", level: "Native" },
  { name: "Russian", level: "Conversational (B1)" },
];

export const cvFile = "/denis-cercasin-cv.pdf";
