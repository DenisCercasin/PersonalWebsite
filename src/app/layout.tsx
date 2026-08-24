import type { ReactNode } from "react";

/**
 * Pass-through root layout. The real `<html>`/`<body>` (fonts, providers,
 * chrome) live in `[locale]/layout.tsx`; this exists only so Next has a root
 * layout for the global `not-found.tsx`, which renders outside the `[locale]`
 * segment and supplies its own document shell.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
