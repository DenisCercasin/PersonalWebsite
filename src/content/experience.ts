import type {
  Achievement,
  Certification,
  Language,
  SkillGroup,
  TimelineItem,
} from "./types";

export const education: TimelineItem[] = [
  {
    id: "edu-hwr",
    role: "BSc Business Information Systems",
    organization: "HWR Berlin",
    location: "Berlin, Germany",
    start: "2023",
    end: "Present",
    summary:
      "Where computer science meets business, from how enterprise software is built to why it is worth building.",
    highlights: [
      "**94%** grade average; HWR Talent recognition, placing in the top **4%** of the cohort.",
      "**2nd** place, Manchester Innovation Challenge 2026; **3rd** place, University of Liverpool Innovation Challenge 2025.",
    ],
    kind: "education",
  },
  {
    id: "edu-ntu",
    role: "Exchange semester — Algorithms & Mathematics",
    organization: "Nanyang Technological University (NTU)",
    location: "Singapore",
    start: "Aug 2026",
    end: "Dec 2026",
    summary:
      "A semester at NTU (QS World University Ranking **#12**) concentrating on the mathematical foundations underneath modern machine learning.",
    highlights: [
      "Academic focus: probability, advanced mathematics, and machine-learning algorithms.",
    ],
    kind: "education",
  },
  {
    id: "edu-rmit",
    role: "Exchange semester — Cybersecurity & Blockchain",
    organization: "RMIT University",
    location: "Melbourne, Australia",
    start: "Jul 2025",
    end: "Jan 2026",
    summary:
      "A hands on semesterk, from exploiting real vulnerabilities to building decentralized applications with smart contracts and on chain logic.",
    highlights: [
      "**4.0 / 4.0** GPA.",
      "Awarded the PROMOS Scholarship.",
      "Academic focus: practical cybersecurity, blockchain applications, and smart contracts.",
    ],
    kind: "education",
  },
  {
    id: "edu-tu-berlin",
    role: "BSc Computer Science (prior studies)",
    organization: "Technical University Berlin",
    location: "Berlin, Germany",
    start: "2022",
    end: "2023",
    summary:
      "A year of foundational computer science covering statistics, data structures, computer organization, and core programming.",
    kind: "education",
  },
];

export const experience: TimelineItem[] = [
  {
    id: "exp-sap",
    role: "Working Student — Signavio Process Mining Associate",
    organization: "SAP",
    location: "Berlin, Germany",
    start: "Dec 2024",
    end: "Present",
    summary:
      "Process mining, automation, governance, and operational improvement across complex enterprise processes.",
    highlights: [
      "Cut manual handling by **~90%** across **1,000+** license and access cases by replacing inbox- and email-based processing with an automated governance workflow.",
      "Won an internal BPM Hackathon in a **4-person** team among **170+** participants, with a data-driven P2P solution focused on avoiding early payments.",
      "Deployed a mass-update workflow in SAP Collaboration Hub for enterprise-wide model-attribute updates.",
      "Analysed end-to-end O2I and P2P workflows with process owners, automation, compliance, and IT stakeholders to surface mining and automation opportunities.",
    ],
    kind: "experience",
  },
  {
    id: "exp-mercedes",
    role: "Working Student — Digital Transformation & Litigation Operations",
    organization: "Mercedes-Benz Group AG",
    location: "Berlin, Germany",
    start: "Jan 2024",
    end: "Dec 2024",
    summary:
      "Automated and modelled business processes across litigation operations, turning manual, error-prone routines into reliable workflows.",
    highlights: [
      "Eliminated manual email sorting for two employees — saving **~2 hours** per day and reducing **~150** monthly errors to **zero** — with a categorization workflow built on SAP Signavio, the corporate data lake, and Power Automate.",
      "Reduced manual workload by up to **85%** in selected workflows through automation.",
      "Improved data and process visibility by analysing operational data with Python and JavaScript, integrating APIs, and modelling workflows.",
    ],
    kind: "experience",
  },
  {
    id: "exp-world-triathlon",
    role: "International Technical Official — Volunteer",
    organization: "World Triathlon",
    location: "International",
    start: "Aug 2022",
    end: "Present",
    summary:
      "Operational leadership at major international sporting events run against a hard deadline in front of a crowd of stakeholders.",
    highlights: [
      "Supported **11** international events across **10** countries as a judge, including the World Triathlon Championship Series, World Championships, T100 World Tour, and World Cup events.",
      "Led teams of **3–8** international Technical Officials during preparation and event days, reporting to the head of operations of World Triathlon.",
    ],
    kind: "experience",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    label: "Engineering",
    items: [
      "Python",
      "JavaScript",
      "SQL",
      "API integration",
      "Git",
      "Docker",
      "Kubernetes",
    ],
  },
  {
    label: "Process & Automation",
    items: [
      "SAP Signavio",
      "BPMN",
      "Process mining",
      "Process modelling",
      "Workflow automation",
      "Power Automate",
    ],
  },
  {
    label: "Data & Analytics",
    items: [
      "Azure SQL Database",
      "Power BI",
      "pandas & data analysis",
      "Data visualisation",
    ],
  },
  {
    label: "Methods & Collaboration",
    items: [
      "Scrum",
      "Jira",
      "Confluence",
      "Requirements engineering",
      "Stakeholder communication",
    ],
  },
];

export const certifications: Certification[] = [
  { name: "SAP GenAI Developer", issuer: "SAP", year: "2026" },
  { name: "Docker Foundations Professional Certificate", issuer: "Docker", year: "2026" },
];

export const achievements: Achievement[] = [
  {
    title: "Manchester Innovation Challenge: 2nd place",
    detail:
      "Prototype for Manchester City Football Club, streamlining operations and fan attraction with ML models.",
    year: "2026",
  },
  {
    title: "BPM Hackathon winner (SAP)",
    detail:
      "Data-driven P2P solution focused on avoiding early payments; 4-person team among 170+ participants.",
    year: "2025",
  },
  {
    title: "HWR Talent: top 4% of cohort",
    detail: "Recognition for a 94% grade average in the Business Information Systems programme.",
    year: "2025",
  },
  {
    title: "University of Liverpool Innovation Challenge: 3rd place",
    detail: "A working PoC of a healthcare AI talking consultant.",
    year: "2025",
  },
];

export const languages: Language[] = [
  { name: "English", level: "Fluent (C1)" },
  { name: "German", level: "Fluent (C1)" },
  { name: "Spanish", level: "Intermediate (B1)" },
  { name: "Romanian", level: "Fluent (C1)" },
  { name: "Russian", level: "Native (C2)" },
];

export const cvFile = "/denis-cercasin-cv.pdf";
