/* ==========================================================================
   Content model — typed data objects. Presentation never hardcodes content;
   pages and templates read from these structures.
   ========================================================================== */

export type ProjectCategory =
  | "Software Engineering"
  | "Artificial Intelligence"
  | "Product"
  | "Design"
  | "Business"
  | "Research";

export type ProjectStatus = "Live" | "In progress" | "Completed" | "Archived" | "Concept";

export interface CaseStudyBlock {
  /** Section heading as shown in the case study. */
  heading: string;
  /** One or more paragraphs of body copy. */
  body: string[];
  /** Optional pull-out list rendered under the body. */
  list?: string[];
}

export interface GalleryImage {
  src: string;
  alt: string;
  /** Optional caption shown beneath the image. */
  caption?: string;
  /** Aspect ratio hint for layout, e.g. "16/10". */
  ratio?: string;
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  /** One-line summary used on cards and indexes. */
  summary: string;
  /** Longer standfirst used at the top of the case study. */
  overview: string;
  role: string;
  year: number;
  status: ProjectStatus;
  /** Tools & technologies. */
  stack: string[];
  featured: boolean;
  /** Smaller experiments render in a lighter list rather than as full cards. */
  experiment?: boolean;
  cover: {
    src: string;
    alt: string;
    ratio?: string;
  };
  /** Optional external links (repo, live site, paper). */
  links?: { label: string; href: string }[];
  /** Structured case-study sections. */
  problem?: string;
  context?: string;
  process?: CaseStudyBlock[];
  research?: string[];
  decisions?: { title: string; detail: string }[];
  implementation?: CaseStudyBlock[];
  outcomes?: string[];
  lessons?: string[];
  gallery?: GalleryImage[];
}

export type ArticleCategory =
  | "Engineering"
  | "Artificial Intelligence"
  | "Product"
  | "Design"
  | "Business"
  | "Notes";

export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "subheading"; text: string }
  | { type: "quote"; text: string; cite?: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "code"; language: string; code: string }
  | { type: "image"; src: string; alt: string; caption?: string; ratio?: string };

export interface Reference {
  label: string;
  href?: string;
}

export interface Article {
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category: ArticleCategory;
  date: string; // ISO YYYY-MM-DD
  words: number;
  featured: boolean;
  cover: {
    src: string;
    alt: string;
    ratio?: string;
  };
  body: ArticleBlock[];
  references?: Reference[];
}

export interface TimelineItem {
  id: string;
  role: string;
  organization: string;
  location?: string;
  start: string; // e.g. "2023"
  end: string; // e.g. "Present"
  summary: string;
  highlights?: string[];
  kind: "education" | "experience" | "internship";
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
}

export interface Achievement {
  title: string;
  detail: string;
  year: string;
}

export interface Language {
  name: string;
  level: string;
}

export interface NavItem {
  /** Translation key under the `nav` namespace in messages/*.json. */
  key: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}
