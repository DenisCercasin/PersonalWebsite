import { notFound } from "next/navigation";

/**
 * Catch-all for unmatched paths under a locale (e.g. `/de/does-not-exist`).
 * Triggering `notFound()` here renders the localized `[locale]/not-found.tsx`
 * — with the translated chrome — instead of the generic global not-found.
 */
export default function CatchAllPage() {
  notFound();
}
