"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Globe } from "lucide-react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

/**
 * Shared hook: switching locale keeps the visitor on the current page.
 * `usePathname` (from next-intl) returns the path without the locale prefix,
 * and `router.replace` re-renders it under the chosen locale.
 */
function useSwitchLocale() {
  const active = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  return {
    active,
    switchTo(locale: string) {
      if (locale === active) return;
      router.replace(pathname, { locale });
    },
  };
}

/**
 * A compact segmented control for switching locale.
 *
 * `variant="inline"` (default) is the tight lowercase row used in the desktop
 * nav. `variant="full"` is a clearer, labelled block with full native names —
 * used inside the mobile menu where there's room to make the choice obvious.
 */
export function LanguageSwitcher({
  className,
  variant = "inline",
}: {
  className?: string;
  variant?: "inline" | "full";
}) {
  const t = useTranslations("languageSwitcher");
  const { active, switchTo } = useSwitchLocale();

  if (variant === "full") {
    return (
      <div className={className}>
        <p className="mb-2 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-ink-muted">
          {t("label")}
        </p>
        <div role="group" aria-label={t("label")} className="flex flex-wrap gap-2">
          {routing.locales.map((locale) => {
            const isActive = locale === active;
            return (
              <button
                key={locale}
                type="button"
                onClick={() => switchTo(locale)}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "rounded-[var(--radius-full)] border px-3.5 py-1.5 text-small transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                  isActive
                    ? "border-ink bg-ink text-paper"
                    : "border-hairline text-ink-soft hover:border-ink/40 hover:text-ink",
                )}
              >
                {t(locale)}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn("flex items-center gap-1", className)}
      role="group"
      aria-label={t("label")}
    >
      {routing.locales.map((locale) => {
        const isActive = locale === active;
        return (
          <button
            key={locale}
            type="button"
            onClick={() => switchTo(locale)}
            aria-current={isActive ? "true" : undefined}
            className={cn(
              "rounded-[var(--radius-full)] px-2 py-1 font-mono text-[0.68rem] uppercase tracking-[0.08em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
              isActive ? "text-ink" : "text-ink-muted hover:text-ink",
            )}
          >
            {locale}
          </button>
        );
      })}
    </div>
  );
}

/**
 * A globe button that reveals a small dropdown of the available languages.
 *
 * Lives in the mobile top bar so visitors can *see* that the site is
 * multilingual without opening the full nav menu. Manages its own open state,
 * and closes on outside click, Escape, or selection.
 */
export function LocaleMenu({ className }: { className?: string }) {
  const t = useTranslations("languageSwitcher");
  const { active, switchTo } = useSwitchLocale();
  const reduced = usePrefersReducedMotion();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={t("label")}
        className="inline-flex h-10 items-center gap-1.5 rounded-full px-2.5 text-ink transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <Globe className="size-[1.15rem]" aria-hidden="true" />
        <span className="font-mono text-[0.68rem] uppercase tracking-[0.08em]">
          {active}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="menu"
            aria-label={t("label")}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 top-full z-[70] mt-2 min-w-[9rem] origin-top-right overflow-hidden rounded-[var(--radius-lg)] border border-hairline bg-paper py-1 shadow-lg"
          >
            {routing.locales.map((locale) => {
              const isActive = locale === active;
              return (
                <li key={locale} role="none">
                  <button
                    type="button"
                    role="menuitemradio"
                    aria-checked={isActive}
                    onClick={() => {
                      switchTo(locale);
                      setOpen(false);
                    }}
                    className={cn(
                      "flex w-full items-center justify-between gap-3 px-3.5 py-2 text-left text-small transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent",
                      isActive ? "text-ink" : "text-ink-soft hover:bg-neutral-100 hover:text-ink",
                    )}
                  >
                    {t(locale)}
                    {isActive && (
                      <Check className="size-4 text-accent" aria-hidden="true" />
                    )}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
