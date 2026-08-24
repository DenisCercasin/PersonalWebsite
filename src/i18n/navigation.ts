import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

/**
 * Locale-aware replacements for `next/link` and `next/navigation`.
 *
 * Import `Link`, `useRouter`, `usePathname`, `redirect`, and `getPathname`
 * from here instead of from `next/*` so that hrefs automatically carry the
 * active locale prefix (e.g. `/projects` renders as `/de/projects` in German).
 */
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
