import { defineRouting } from "next-intl/routing";

/**
 * Locale configuration for the whole site.
 *
 * `en` is the source of truth and the fallback for any string or content that
 * has not been translated yet. German is authored next; Russian is scaffolded
 * now (present in the type system and routing) but populated later — adding it
 * is "drop in messages/ru.json + content/ru", with no architectural changes.
 *
 * `localePrefix: "as-needed"` keeps English at the root (`/projects`) so the
 * existing, already-indexed URLs are preserved, while other locales are
 * prefixed (`/de/projects`, `/ru/projects`). Switch to "always" here if you
 * would rather every locale be prefixed (`/en/projects`).
 */
export const routing = defineRouting({
  locales: ["en", "de", "ru"],
  defaultLocale: "en",
  localePrefix: "as-needed",
});

export type Locale = (typeof routing.locales)[number];
