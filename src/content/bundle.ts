/* ==========================================================================
   Shape of a per-locale content bundle. English (`./en.ts`) is the canonical
   implementation; German and Russian bundles are checked against these types,
   so a missing field is a compile error rather than a runtime surprise.

   Fields here are deliberately widened (plain `string`, not literals) so that
   translated bundles can supply different prose for the same shape.
   ========================================================================== */

import type {
  Achievement,
  Article,
  Certification,
  Language,
  Project,
  SkillGroup,
  SocialLink,
  TimelineItem,
} from "./types";

export interface SiteContent {
  /** Brand name — identical across locales. */
  name: string;
  role: string;
  title: string;
  tagline: string;
  description: string;
  /** Structural — identical across locales. */
  url: string;
  /** Structural — identical across locales. */
  email: string;
  location: string;
  availability: string;
}

export interface BeyondItem {
  kind: string;
  title: string;
  stat?: string;
  statLabel?: string;
  detail: string;
}

export interface AboutContent {
  intro: { mission: string; summary: string };
  credo: string[];
  biography: string[];
  values: { title: string; detail: string }[];
  areas: { label: string; detail: string }[];
  toolkit: SkillGroup[];
  beyond: BeyondItem[];
}

export interface ExperienceContent {
  education: TimelineItem[];
  experience: TimelineItem[];
  skillGroups: SkillGroup[];
  certifications: Certification[];
  achievements: Achievement[];
  languages: Language[];
  cvFile: string;
}

export interface RawContent {
  site: SiteContent;
  socials: SocialLink[];
  projects: Project[];
  articles: Article[];
  about: AboutContent;
  experience: ExperienceContent;
}
