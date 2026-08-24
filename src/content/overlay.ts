/* ==========================================================================
   Helpers for building a translated bundle as an overlay over English.

   A translation supplies only prose; structural fields (slug, year, stack,
   cover image, links, category, status, ids, dates) are inherited from the
   English base, so they can never drift out of sync. Untranslated entries or
   fields simply keep their English text.
   ========================================================================== */

import type { GalleryImage, Project, TimelineItem } from "./types";

/** Translatable subset of a project. `gallery` may translate alt/caption only;
 *  the image `src`/`ratio` are kept from the English base. */
export type ProjectTranslation = Partial<Omit<Project, "gallery">> & {
  gallery?: Partial<GalleryImage>[];
};

/** Translatable subset of a timeline entry (includes the date rail, so
 *  month names and the "Present" sentinel localize). */
export type TimelineTranslation = Partial<
  Pick<
    TimelineItem,
    "role" | "organization" | "location" | "summary" | "highlights" | "start" | "end"
  >
>;

/** Merge one project's translation over its English base. */
export function mergeProject(
  base: Project,
  tr?: ProjectTranslation,
): Project {
  if (!tr) return base;
  const merged = { ...base, ...tr } as Project;
  if (tr.gallery && base.gallery) {
    merged.gallery = base.gallery.map((img, i) => ({ ...img, ...tr.gallery![i] }));
  }
  return merged;
}

/** Map an English project list through a slug-keyed translation table. */
export function mergeProjects(
  base: Project[],
  translations: Record<string, ProjectTranslation>,
): Project[] {
  return base.map((p) => mergeProject(p, translations[p.slug]));
}

/** Map an English timeline through an id-keyed translation table. */
export function mergeTimeline(
  base: TimelineItem[],
  translations: Record<string, TimelineTranslation>,
): TimelineItem[] {
  return base.map((item) => ({ ...item, ...translations[item.id] }));
}
