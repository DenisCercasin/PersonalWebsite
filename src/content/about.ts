/* Editorial narrative content for the About page and home summary. */

export const intro = {
  mission:
    "I build at the seam between software and the reasons people need it — where an engineering decision becomes a product decision becomes a business one.",
  summary:
    "I'm a Business Informatics student working across software engineering, artificial intelligence, and product design. I care about tools that are honest about what they know, interfaces that respect the people using them, and the unglamorous data models underneath both.",
};

export const biography: string[] = [
  "I'm Denis — a Business Informatics student in Vienna, drawn to the space where systems meet the people and decisions they serve. The degree pairs computer science with information systems and management, and I've come to read it less as two subjects than as one skill: moving cleanly between how something is built and why it's worth building.",
  "That interest shows up in the work I gravitate to. I like problems that sit at seams — an AI model and the humans who have to trust it, a curriculum and the students who plan around it, a raw dataset and the business decision it's meant to inform. The interesting part is rarely the isolated piece of technology; it's the translation.",
  "In practice, I move between roles. I design and build software, I train and evaluate small machine-learning systems, I think about products and the market around them, and I care a great deal about how the result looks and feels. I'd rather be genuinely versatile than narrowly specialised too early.",
];

export const values = [
  {
    title: "Honesty over polish",
    detail:
      "A tool that's clear about what it doesn't know earns more trust than one that hides its uncertainty behind a confident interface.",
  },
  {
    title: "Craft in the unglamorous parts",
    detail:
      "Most of a product's quality lives in the data model, the edge cases, and the error states — the parts no screenshot shows.",
  },
  {
    title: "Restraint as a discipline",
    detail:
      "Knowing what to leave out is the harder half of design. I aim for work that feels considered, not crowded.",
  },
  {
    title: "Translation as a skill",
    detail:
      "The most useful thing I do is move a decision cleanly between the people who think in systems and the people who think in outcomes.",
  },
];

export const areas = [
  {
    label: "Software Engineering",
    detail: "Full-stack TypeScript, clean data models, and interfaces that hold up.",
  },
  {
    label: "Artificial Intelligence",
    detail: "Applied ML and LLM systems, with a bias toward evaluation and trust.",
  },
  {
    label: "Product",
    detail: "Discovery, scoping, and shipping — turning ambiguity into something usable.",
  },
  {
    label: "Design",
    detail: "Editorial interfaces, design systems, and the craft of typography on screen.",
  },
  {
    label: "Business",
    detail: "Reading data and markets, and making technical arguments a business will trust.",
  },
];

export const toolkit = [
  {
    label: "Building",
    items: ["TypeScript", "React / Next.js", "Node.js", "Python", "PostgreSQL"],
  },
  {
    label: "AI & Data",
    items: ["scikit-learn", "PyTorch", "RAG systems", "pandas", "Model evaluation"],
  },
  {
    label: "Design & Craft",
    items: ["Figma", "Design systems", "Prototyping", "Accessibility"],
  },
  {
    label: "Domains",
    items: ["Fintech", "Developer tools", "Education", "Productivity"],
  },
];

/**
 * "Beyond the work" — the things that don't fit on a CV: hobbies, habits, and
 * a couple of small sporting achievements. Rendered as an interactive slider.
 * `stat` / `statLabel` are optional; cards without them lean on the detail copy.
 */
export const beyond = [
  {
    kind: "On foot",
    title: "Half-marathon finisher",
    stat: "1:47",
    statLabel: "personal best",
    detail:
      "Distance running started as a way to switch off during exam weeks and stuck. The Danube path does most of the convincing.",
  },
  {
    kind: "Over the board",
    title: "Club chess",
    stat: "1750",
    statLabel: "rating, still climbing",
    detail:
      "A standing Tuesday game at a local club. It's the same discipline as good engineering — plan a few moves ahead, then adapt when the board disagrees.",
  },
  {
    kind: "On film",
    title: "35mm photography",
    stat: "36",
    statLabel: "frames, no undo",
    detail:
      "A fully manual camera, one roll at a time. There's no delete button, so every frame has to be worth the shutter.",
  },
  {
    kind: "On two wheels",
    title: "Cycling around Vienna",
    detail:
      "My default way to see the city and clear my head. Most of the ideas I like best arrived somewhere between two districts.",
  },
  {
    kind: "In print",
    title: "Long-form reading",
    detail:
      "Essays, history, and the occasional dense technical book. I'd rather understand one thing deeply than skim ten.",
  },
  {
    kind: "In detail",
    title: "Typography & type history",
    detail:
      "A quiet obsession with how letters are drawn and set. It's where my eye for interface craft was first trained.",
  },
];
