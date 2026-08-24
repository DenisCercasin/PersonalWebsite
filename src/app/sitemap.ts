import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getProjects, getArticles } from "@/content";
import { routing } from "@/i18n/routing";

/** Build an absolute URL for a path under a given locale (as-needed prefix). */
function localizedUrl(locale: string, path: string) {
  const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;
  return `${site.url}${prefix}${path}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPaths = [
    "",
    "/about",
    "/projects",
    "/writing",
    "/experience",
    "/contact",
  ];

  // Slugs are shared across locales.
  const projectPaths = getProjects(routing.defaultLocale).map(
    (p) => `/projects/${p.slug}`,
  );
  const articleEntries = getArticles(routing.defaultLocale).map((a) => ({
    path: `/writing/${a.slug}`,
    lastModified: new Date(a.date),
  }));

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    for (const path of staticPaths) {
      entries.push({
        url: localizedUrl(locale, path),
        lastModified: now,
        changeFrequency: "monthly",
        priority: path === "" ? 1 : 0.8,
      });
    }
    for (const path of projectPaths) {
      entries.push({
        url: localizedUrl(locale, path),
        lastModified: now,
        changeFrequency: "yearly",
        priority: 0.6,
      });
    }
    for (const { path, lastModified } of articleEntries) {
      entries.push({
        url: localizedUrl(locale, path),
        lastModified,
        changeFrequency: "yearly",
        priority: 0.6,
      });
    }
  }

  return entries;
}
