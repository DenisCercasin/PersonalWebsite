/* ==========================================================================
   Locale-aware content registry.

   Components never import content modules (`./projects`, `./about`, …)
   directly — they call these getters with the active locale. Derivation logic
   (featured/experiments/case-studies, slug lookups, related items) lives here
   and is shared across locales; each locale bundle supplies only data.

   To add or update a translation: edit `./de.ts` / `./ru.ts` (translation
   overlays over the English data) — no changes are needed here or in any
   consumer. Unknown locales, and untranslated fields, fall back to English.

   The active locale comes from `params.locale` in server components, or from
   `useLocale()` (next-intl) in client components.
   ========================================================================== */

import { routing, type Locale } from "@/i18n/routing";
import type { Article, Project } from "./types";
import type { RawContent } from "./bundle";
import { en } from "./en";
import { de } from "./de";
import { ru } from "./ru";

export { primaryNav } from "./site";

const bundles: Record<Locale, RawContent> = { en, de, ru };

/** Resolve a bundle for any (possibly unknown) locale, defaulting to English. */
function pick(locale: string): RawContent {
  return bundles[locale as Locale] ?? bundles[routing.defaultLocale];
}

/* ----------------------------------------------------------------- site */

export const getSite = (locale: string) => pick(locale).site;
export const getSocials = (locale: string) => pick(locale).socials;

/* -------------------------------------------------------------- projects */

export const getProjects = (locale: string) => pick(locale).projects;
export const getFeaturedProjects = (locale: string) =>
  pick(locale).projects.filter((p) => p.featured);
export const getExperiments = (locale: string) =>
  pick(locale).projects.filter((p) => p.experiment);
export const getCaseStudies = (locale: string) =>
  pick(locale).projects.filter((p) => !p.experiment);
export const getProject = (locale: string, slug: string) =>
  pick(locale).projects.find((p) => p.slug === slug);

export function getRelatedProjects(
  locale: string,
  slug: string,
  count = 2,
): Project[] {
  const list = pick(locale).projects;
  const current = list.find((p) => p.slug === slug);
  if (!current) return list.slice(0, count);
  const sameCategory = list.filter(
    (p) => p.slug !== slug && p.category === current.category,
  );
  const others = list.filter(
    (p) => p.slug !== slug && p.category !== current.category,
  );
  return [...sameCategory, ...others].slice(0, count);
}

/* -------------------------------------------------------------- articles */

export const getArticles = (locale: string) => pick(locale).articles;
export const getFeaturedArticle = (locale: string): Article | undefined => {
  const list = pick(locale).articles;
  return list.find((a) => a.featured) ?? list[0];
};
export const getArticle = (locale: string, slug: string) =>
  pick(locale).articles.find((a) => a.slug === slug);

export function getRelatedArticles(
  locale: string,
  slug: string,
  count = 2,
): Article[] {
  const list = pick(locale).articles;
  const current = list.find((a) => a.slug === slug);
  if (!current) return list.slice(0, count);
  const sameCategory = list.filter(
    (a) => a.slug !== slug && a.category === current.category,
  );
  const others = list.filter(
    (a) => a.slug !== slug && a.category !== current.category,
  );
  return [...sameCategory, ...others].slice(0, count);
}

/* ----------------------------------------------------------------- about */

export const getAbout = (locale: string) => pick(locale).about;

/* ------------------------------------------------------------ experience */

export const getExperienceContent = (locale: string) => pick(locale).experience;
