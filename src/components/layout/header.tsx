"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { primaryNav } from "@/content/site";
import type { SocialLink } from "@/content/types";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";
import { Container } from "./container";
import { LanguageSwitcher, LocaleMenu } from "./language-switcher";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

interface HeaderProps {
  socials: SocialLink[];
  /** Brand name (identical across locales, passed to avoid a content import). */
  siteName: string;
}

export function Header({ socials, siteName }: HeaderProps) {
  const t = useTranslations();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on route change.
  useEffect(() => setOpen(false), [pathname]);

  // Remembers where the page was (and which route) when the menu opened.
  const lockRef = useRef({ y: 0, path: "" });

  // Lock background scroll while the menu is open. Uses the position:fixed
  // technique (rather than `overflow: hidden`) so it reliably freezes the real
  // scroller regardless of which element scrolls. On close, restore the saved
  // position only if we're still on the same page (closed via X); if the route
  // changed, the user navigated, so let the new page start at the top.
  useEffect(() => {
    const { body } = document;
    if (open) {
      if (body.style.position !== "fixed") {
        lockRef.current = { y: window.scrollY, path: pathname };
        body.style.position = "fixed";
        body.style.top = `-${lockRef.current.y}px`;
        body.style.left = "0";
        body.style.right = "0";
      }
      return;
    }
    if (body.style.position === "fixed") {
      const { y, path } = lockRef.current;
      body.style.position = "";
      body.style.top = "";
      body.style.left = "";
      body.style.right = "";
      window.scrollTo(0, path === pathname ? y : 0);
    }
  }, [open, pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-colors duration-[var(--animate-duration-base)]",
        open
          ? "border-b border-hairline bg-paper"
          : scrolled
            ? "border-b border-hairline bg-paper/85 backdrop-blur-md"
            : "border-b border-transparent bg-paper",
      )}
    >
      <Container className="flex h-16 items-center justify-between md:h-20">
        <Link
          href="/"
          className="group/logo flex items-baseline gap-2 rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          aria-label={t("a11y.home", { name: siteName })}
        >
          <span className="font-display text-[1.15rem] tracking-tight text-ink">
            {siteName}
          </span>
          <span
            className="hidden size-1.5 rounded-full bg-accent sm:inline-block"
            aria-hidden="true"
          />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label={t("a11y.primaryNav")} className="hidden md:block">
          <ul className="flex items-center gap-8">
            {primaryNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative text-small font-medium transition-colors duration-[var(--animate-duration-base)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
                      active ? "text-ink" : "text-ink-soft hover:text-ink",
                    )}
                  >
                    {t(`nav.${item.key}`)}
                    <span
                      className={cn(
                        "absolute -bottom-1.5 left-0 h-px bg-accent transition-all duration-[var(--animate-duration-base)] ease-[var(--ease-out-quart)]",
                        active ? "w-full" : "w-0",
                      )}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}
            <li>
              <LocaleMenu />
            </li>
          </ul>
        </nav>

        {/* Mobile controls: a visible language affordance next to the menu
            button, so the site reads as multilingual without opening the nav. */}
        <div className="flex items-center gap-1 md:hidden">
          {!open && <LocaleMenu />}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="-mr-2 inline-flex size-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t("a11y.closeMenu") : t("a11y.openMenu")}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[60] flex flex-col bg-paper md:hidden"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* The overlay's own top bar keeps the close button in view
                regardless of how far the page was scrolled. */}
            <Container className="flex h-16 shrink-0 items-center justify-between">
              <span className="font-display text-[1.15rem] tracking-tight text-ink">
                {siteName}
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="-mr-2 inline-flex size-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                aria-label={t("a11y.closeMenu")}
              >
                <X className="size-5" />
              </button>
            </Container>

            <Container className="flex flex-1 flex-col justify-between pb-12 pt-2">
              <nav aria-label={t("a11y.mobileNav")}>
                <ul className="flex flex-col">
                  {primaryNav.map((item, i) => {
                    const active = isActive(pathname, item.href);
                    return (
                      <motion.li
                        key={item.href}
                        initial={reduced ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.4,
                          delay: reduced ? 0 : 0.06 + i * 0.05,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="border-b border-hairline"
                      >
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          className="flex items-center justify-between py-5 font-display text-[1.6rem] text-ink"
                        >
                          {t(`nav.${item.key}`)}
                          {active && (
                            <span
                              className="size-1.5 rounded-full bg-accent"
                              aria-hidden="true"
                            />
                          )}
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              <div className="flex flex-col gap-6">
                <LanguageSwitcher variant="full" />
                <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-hairline pt-6">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target={s.href.startsWith("http") ? "_blank" : undefined}
                      rel={s.href.startsWith("http") ? "noreferrer noopener" : undefined}
                      className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-ink-soft"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
