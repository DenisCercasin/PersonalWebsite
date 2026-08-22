import type { NavItem, SocialLink } from "./types";

export const site = {
  name: "Denis Cercasin",
  role: "Business Information Systems",
  /** Used in <title> templates and structured data. */
  title: "Denis Cercasin — Business Information Systems, Process & Automation",
  tagline:
    "Business Information Systems student working across enterprise software, process automation, and data-driven transformation.",
  description:
    "Denis Cercasin is a Business Information Systems student with experience at SAP and Mercedes-Benz across process mining, automation, data analytics, and digital transformation. Selected projects, writing, and background.",
  /** Canonical production URL — update on deploy. */
  url: "https://deniscercasin.com",
  email: "deniscercasin@gmail.com",
  location: "Europe-based · Currently in Singapore",
  availability: "Open to a 6-month internship from January 2027",
} as const;

export const primaryNav: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  // Blog archived for now — restore this link when articles go live again.
  // { label: "Blog", href: "/writing" },
  { label: "Contact", href: "/contact" },
];

export const socials: SocialLink[] = [
  {
    label: "Email",
    href: "mailto:deniscercasin@gmail.com",
    handle: "deniscercasin@gmail.com",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/denis-cercasin",
    handle: "in/denis-cercasin",
  },
  {
    label: "GitHub",
    href: "https://github.com/DenisCercasin",
    handle: "@DenisCercasin",
  },
];
