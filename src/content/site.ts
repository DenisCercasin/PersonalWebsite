import type { NavItem, SocialLink } from "./types";

export const site = {
  name: "Denis Cercasin",
  role: "Business Informatics",
  /** Used in <title> templates and structured data. */
  title: "Denis Cercasin — Business Informatics, Software & AI",
  tagline:
    "Business Informatics student working across software engineering, artificial intelligence, and product design.",
  description:
    "Denis Cercasin is a Business Informatics student building at the intersection of software engineering, artificial intelligence, business, and product design. Selected projects, writing, and background.",
  /** Canonical production URL — update on deploy. */
  url: "https://deniscercasin.com",
  email: "deniscercasin@gmail.com",
  location: "Remote, worldwide",
  availability: "Open to a 6-month internship from January 2027",
} as const;

export const primaryNav: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/writing" },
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
    href: "https://www.linkedin.com/in/deniscercasin",
    handle: "in/deniscercasin",
  },
  {
    label: "GitHub",
    href: "https://github.com/deniscercasin",
    handle: "@deniscercasin",
  },
];
