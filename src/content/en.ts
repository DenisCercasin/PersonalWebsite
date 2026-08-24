/* ==========================================================================
   English content bundle — the source of truth and the fallback for every
   other locale. This module exposes DATA only; derivation logic (filtering
   featured projects, slug lookups, related items) lives in `./index.ts` and is
   shared across locales, so translated bundles (`./de.ts`, `./ru.ts`) supply
   only data.
   ========================================================================== */

import { site, socials } from "./site";
import { projects } from "./projects";
import { articles } from "./articles";
import {
  intro,
  credo,
  biography,
  values,
  areas,
  toolkit,
  beyond,
} from "./about";
import {
  education,
  experience,
  skillGroups,
  certifications,
  achievements,
  languages,
  cvFile,
} from "./experience";
import type { RawContent } from "./bundle";

export const en: RawContent = {
  site,
  socials,
  projects,
  articles,
  about: { intro, credo, biography, values, areas, toolkit, beyond },
  experience: {
    education,
    experience,
    skillGroups,
    certifications,
    achievements,
    languages,
    cvFile,
  },
};

export type { RawContent } from "./bundle";
