import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "./routing";

/**
 * Per-request i18n configuration consumed by the next-intl plugin.
 *
 * Messages (UI microcopy) are loaded from `messages/{locale}.json`. Structured
 * content (projects, articles, etc.) is loaded separately via the getters in
 * `@/content` — this file is only concerned with the interface strings.
 */
export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
