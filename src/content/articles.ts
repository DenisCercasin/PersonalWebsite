import type { Article } from "./types";

/**
 * ARCHIVED — the blog is intentionally hidden for now.
 * All entries are preserved below in `archivedArticles` and can be brought
 * back live by re-pointing `articles` at this array (see the export below).
 * The "Blog" nav link is commented out in `content/site.ts`.
 */
const archivedArticles: Article[] = [
  {
    slug: "designing-for-when-the-model-is-wrong",
    title: "Designing for when the model is wrong",
    subtitle:
      "The hardest part of an AI product is not the model's accuracy. It is the interface around its mistakes.",
    excerpt:
      "Most AI product thinking optimises the average case. The experience is decided by the tail — the moments the model is confidently wrong — and that is a design problem, not a modelling one.",
    category: "Artificial Intelligence",
    date: "2025-11-12",
    words: 1400,
    featured: true,
    cover: {
      src: "/images/articles/designing-for-when-the-model-is-wrong-cover.svg",
      alt: "Cover — abstract editorial forms suggesting confidence and uncertainty.",
      ratio: "16/9",
    },
    body: [
      {
        type: "paragraph",
        text: "When people talk about building with machine learning, the conversation gravitates to accuracy: benchmark numbers, model sizes, evaluation scores. Those matter. But after building a few AI-shaped products, I have come to think they are the least interesting part of the work. The experience a person actually has is decided somewhere else — in the handful of moments when the model is wrong, and the interface has to decide what happens next.",
      },
      {
        type: "heading",
        text: "The tail is the product",
      },
      {
        type: "paragraph",
        text: "A classifier that is 92% accurate sounds excellent until you consider the 8%. If those failures are distributed across a user's most important tasks, the felt reliability is far lower than the number suggests. People do not average their experience; they remember the time the tool confidently mislabelled something that mattered.",
      },
      {
        type: "paragraph",
        text: "This is why I have stopped treating the error rate as a single figure to minimise and started treating the error experience as a surface to design. Two products with identical accuracy can feel completely different depending on how they handle being wrong.",
      },
      {
        type: "quote",
        text: "A model's accuracy is a property of the model. A product's trustworthiness is a property of its interface.",
      },
      {
        type: "heading",
        text: "Three moves that help",
      },
      {
        type: "subheading",
        text: "1. Show confidence, and mean it",
      },
      {
        type: "paragraph",
        text: "If the system has a notion of how sure it is, the interface should too. Surfacing confidence is not about displaying a probability — most people do not want a number — it is about ordering the experience so that uncertain results ask for attention and confident ones recede. In a categorisation tool I built, the single most effective change was simply sorting low-confidence rows to the top.",
      },
      {
        type: "subheading",
        text: "2. Make correction a first-class action",
      },
      {
        type: "paragraph",
        text: "When the model is wrong, fixing it should feel like teaching, not like fighting an error state. That means correction lives in the main flow, is instant, and — ideally — visibly improves future behaviour. A tool that learns from being corrected earns a kind of patience that a static one never will.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Corrections belong in the primary interface, not a settings screen.",
          "Every correction should feel like it changed something.",
          "Never punish the user for the model's mistake with friction.",
        ],
      },
      {
        type: "subheading",
        text: "3. Let the system abstain",
      },
      {
        type: "paragraph",
        text: "The most underrated behaviour in an AI product is the honest 'I'm not sure'. A retrieval system I worked on became dramatically more trusted the moment it started refusing to answer when its evidence was thin. Abstention feels like a loss on a benchmark and a win in practice.",
      },
      {
        type: "code",
        language: "typescript",
        code: "function answer(query: Query): Answer {\n  const evidence = retrieve(query);\n  // Abstaining is a valid, designed outcome — not a failure path.\n  if (evidence.score < THRESHOLD) {\n    return { kind: \"abstain\", reason: \"insufficient evidence\" };\n  }\n  return generate(query, evidence);\n}",
      },
      {
        type: "paragraph",
        text: "None of this is exotic. It is ordinary product craft applied to a probabilistic core. And that, I think, is the point: building with AI is less a new discipline than an old one — designing for uncertainty — with the uncertainty moved into the centre of the product.",
      },
      {
        type: "image",
        src: "/images/articles/designing-for-when-the-model-is-wrong-1.svg",
        alt: "An editorial diagram contrasting confident and uncertain outputs.",
        caption: "Ordering by confidence turns an error rate into a designed experience.",
        ratio: "16/9",
      },
      {
        type: "heading",
        text: "Where this leaves me",
      },
      {
        type: "paragraph",
        text: "I still care about model quality. But when I sit down to build something now, I start from the failure cases and work backwards. What does the product do when it does not know? What does correction feel like? Where does it earn the right to be trusted? Answer those well, and a modest model can carry a genuinely good product. Answer them poorly, and no benchmark will save you.",
      },
    ],
    references: [
      {
        label: "Amershi et al. — Guidelines for Human-AI Interaction (CHI 2019)",
        href: "https://www.microsoft.com/en-us/research/publication/guidelines-for-human-ai-interaction/",
      },
      { label: "Notes from building Ledger and Signal (this site)", href: "/projects" },
    ],
  },

  {
    slug: "business-informatics-is-a-translation-discipline",
    title: "Business Informatics is a translation discipline",
    subtitle:
      "The degree is not half computer science and half business. It is the practice of moving cleanly between the two.",
    excerpt:
      "The most valuable skill the field teaches is not coding or strategy — it is translation between people who think in systems and people who think in outcomes.",
    category: "Business",
    date: "2025-09-03",
    words: 1100,
    featured: false,
    cover: {
      src: "/images/articles/business-informatics-is-a-translation-discipline-cover.svg",
      alt: "Cover — two column systems meeting at a seam.",
      ratio: "16/9",
    },
    body: [
      {
        type: "paragraph",
        text: "When I tell people I study Business Informatics, the usual response is to picture it as a compromise — a bit of programming, a bit of management, mastery of neither. I understand the instinct, but I think it misreads the field. The core skill is not the union of two syllabuses. It is translation.",
      },
      {
        type: "heading",
        text: "Two languages, one problem",
      },
      {
        type: "paragraph",
        text: "Engineers reason in systems: state, constraints, edge cases. Business people reason in outcomes: cost, risk, timing, who is accountable. Both are describing the same problem, and both are usually right within their own frame. What goes wrong is the handoff — the requirement that loses its meaning crossing the gap, the technical constraint that never reaches the person making the trade-off.",
      },
      {
        type: "quote",
        text: "Most project failures I have seen were not failures of engineering or of strategy. They were failures of translation between them.",
      },
      {
        type: "paragraph",
        text: "Sitting in the middle is uncomfortable — you are rarely the deepest expert in the room on either side. But being able to hold both models at once, and move a decision cleanly from one to the other, turns out to be scarce and valuable.",
      },
      {
        type: "heading",
        text: "What I try to practise",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Restate a technical constraint as a business trade-off before proposing a solution.",
          "Turn a vague business goal into something a system can actually be measured against.",
          "Make the cost of a decision legible to whoever is accountable for it.",
        ],
      },
      {
        type: "paragraph",
        text: "That is the work I find most interesting, and it is why the projects I care about tend to sit at seams — an AI model and the humans who have to trust it, a curriculum and the students who have to plan around it, a dataset and the decision it is supposed to inform.",
      },
    ],
    references: [{ label: "Related project — Rent Tracker", href: "/projects/rent-tracker" }],
  },

  {
    slug: "in-praise-of-boring-technology",
    title: "In praise of boring technology",
    subtitle: "A note on choosing tools you will still understand at 2am in six months.",
    excerpt:
      "The most productive technical decision is usually the least exciting one. A short argument for boring, legible tools.",
    category: "Engineering",
    date: "2025-06-18",
    words: 800,
    featured: false,
    cover: {
      src: "/images/articles/in-praise-of-boring-technology-cover.svg",
      alt: "Cover — a calm, orderly arrangement of simple forms.",
      ratio: "16/9",
    },
    body: [
      {
        type: "paragraph",
        text: "Every side project is a small referendum on how much novelty you can afford. It is tempting to treat each one as a chance to learn the newest framework. Increasingly, I reach for the boring option instead — the tool I already understand, whose failure modes I can predict, whose documentation is stable.",
      },
      {
        type: "paragraph",
        text: "Boring technology is not a lack of ambition. It is spending your limited novelty budget where it actually differentiates the work. In a project about AI-assisted categorisation, the interesting part is the categorisation — not the database. So the database should be the most predictable thing in the stack.",
      },
      {
        type: "quote",
        text: "Choose tools you will still understand at 2am, six months from now, when something breaks.",
      },
      {
        type: "paragraph",
        text: "The reward is compounding. Boring tools free attention for the one or two genuinely hard things a project is really about — which is, usually, the whole reason it was worth building.",
      },
    ],
  },

  {
    slug: "notes-on-editorial-interfaces",
    title: "Notes on editorial interfaces",
    subtitle: "Why I keep reaching for magazine layout instead of dashboard layout.",
    excerpt:
      "A few working notes on bringing the restraint and hierarchy of print into product interfaces.",
    category: "Design",
    date: "2025-02-27",
    words: 700,
    featured: false,
    cover: {
      src: "/images/articles/notes-on-editorial-interfaces-cover.svg",
      alt: "Cover — an editorial grid with generous whitespace.",
      ratio: "16/9",
    },
    body: [
      {
        type: "paragraph",
        text: "I keep coming back to print for interface inspiration. Not for nostalgia, but because editorial design has spent a century solving problems software is still clumsy at: hierarchy, rhythm, the confident use of empty space.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Whitespace is structure, not leftover room.",
          "Typography can carry hierarchy that colour and boxes usually get asked to.",
          "A strong grid makes restraint feel intentional rather than sparse.",
        ],
      },
      {
        type: "paragraph",
        text: "The risk with editorial interfaces is mistaking decoration for craft. The magazines worth learning from are disciplined, not ornate. That discipline — knowing what to leave out — is the part I am still practising.",
      },
    ],
  },
];

/**
 * Live list. Empty while the blog is archived — swap in `archivedArticles`
 * to publish everything again.
 */
export const articles: Article[] = [];

export const featuredArticle: Article | undefined =
  articles.find((a) => a.featured) ?? articles[0];

export const articleCategories = Array.from(
  new Set(articles.map((a) => a.category)),
);

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getRelatedArticles(slug: string, count = 2): Article[] {
  const current = getArticle(slug);
  if (!current) return articles.slice(0, count);
  const sameCategory = articles.filter(
    (a) => a.slug !== slug && a.category === current.category,
  );
  const others = articles.filter(
    (a) => a.slug !== slug && a.category !== current.category,
  );
  return [...sameCategory, ...others].slice(0, count);
}
