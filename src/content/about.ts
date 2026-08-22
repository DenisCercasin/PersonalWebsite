/* Editorial narrative content for the About page and home summary. */

export const intro = {
  mission:
    "I build at the seam between software and the reasons people need it — where an engineering decision becomes a process decision becomes a business one.",
  summary:
    "I'm a Business Information Systems student with experience at SAP and Mercedes-Benz across process mining, automation, and digital transformation. I care about processes that are honest about where they leak time, and the unglamorous data models underneath the tools that fix them.",
};

/** Short, declarative lines rendered large as a lead-in above the prose bio. */
export const credo: string[] = [
  "Value is the only currency.",
  "Over the fence.",
  "Build what matters.",
  "Personality matters.",
];

export const biography: string[] = [
  "Hi, I'm Denis Cercasin, a Business Information Systems student at HWR Berlin. I work somewhere between technology and business, with a focus on understanding problems properly before trying to solve them.",
  "I grew up in Moldova and have studied in Germany, Switzerland, Australia, and Singapore. New places, new systems, new people. I like getting into unfamiliar environments and figuring them out quickly.",
  "My work has taken me from process automation at Mercedes Benz to process mining and automation at SAP, alongside university projects in software, data, cybersecurity, and machine learning. Different tools, same principle: build something useful.",
  "I plan to achieve a lot. Even better if we achieve some of it together.",
];

export const values = [
  {
    title: "Lock in and stay humble",
    detail: "Do the work, keep learning, let the results speak.",
  },
  {
    title: "Fail fast",
    detail: "Try it, break it, learn from it, improve it.",
  },
  {
    title: "Hard work beats all work",
    detail: "Consistency gets further than occasional brilliance.",
  },
  {
    title: "Keep it simple",
    detail: "If it needs too much explaining, it is probably too complicated.",
  },
];

export const areas = [
  {
    label: "Process & Automation",
    detail: "Process mining, BPMN modelling, and workflow automation that removes manual toil.",
  },
  {
    label: "Software Engineering",
    detail: "Python, JavaScript, SQL, and API integration — the glue that makes processes run.",
  },
  {
    label: "Data & Analytics",
    detail: "Turning operational data into visibility with Power BI, pandas, and clean models.",
  },
  {
    label: "Digital Transformation",
    detail: "Translating between process owners, compliance, and IT to make change stick.",
  },
  {
    label: "Business",
    detail: "Reading data and processes, and making a technical case a business will trust.",
  },
];

export const toolkit = [
  {
    label: "Building",
    items: ["Python", "JavaScript", "SQL", "API integration", "Git"],
  },
  {
    label: "Process & Automation",
    items: ["SAP Signavio", "BPMN", "Process mining", "Power Automate"],
  },
  {
    label: "Data & Analytics",
    items: ["Azure SQL", "Power BI", "pandas", "Data visualisation"],
  },
  {
    label: "Domains",
    items: ["Enterprise software", "Digital transformation", "Automation", "Governance"],
  },
];

/**
 * "Beyond the work" — the things that don't fit on a CV: hobbies, habits, and
 * a couple of small sporting achievements. Rendered as an interactive slider.
 * `stat` / `statLabel` are optional; cards without them lean on the detail copy.
 */
export const beyond = [
  {
    kind: "Triathlon",
    title: "National\nvice-champion",
    stat: "2021",
    statLabel: "",
    detail:
      "Olympic distance.\nRaced as part of the national team.",
  },
  {
    kind: "Swimmer",
    title: "Bosphorus cross-continental swim",
    stat: "6.5km",
    detail:
      "Asia to Europe, 2022. The longest 49 minutes of my life.",
  },
  {
    kind: "Latin dance",
    title: "Competitive Latin",
    stat: "3rd",
    statLabel: "",
    detail:
      "A podium at the BTDS Berlin Open and qualification for the ETDS London.",
  },
  {
    kind: "On the map",
    title: "Countries visited",
    stat: "35",
    statLabel: "",
    detail:
      "And counting.\nA few new Asian ones are about to join the list.",
  },
  {
    kind: "On the ground",
    title: "World Triathlon events",
    stat: "11",
    statLabel: "",
    detail:
      "International Technical Official.\nEnough time trackside that some of the elite athletes now feel like friends.",
  },
  {
    kind: "Basketball",
    title: "Cantonal Basketball Team",
    stat: "U16",
    statLabel: "Solothurn, Switzerland",
    detail:
      "Played for the canton's U16 basketball team during my exchange year in Solothurn.",
  },
];
