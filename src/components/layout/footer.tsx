"use client";

import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { primaryNav } from "@/content/site";
import type { SiteContent } from "@/content/bundle";
import type { SocialLink } from "@/content/types";
import { Container } from "./container";

interface FooterProps {
  site: SiteContent;
  socials: SocialLink[];
}

export function Footer({ site, socials }: FooterProps) {
  const t = useTranslations();
  const year = new Date().getFullYear();
  const pathname = usePathname();
  const showCta = pathname !== "/contact";

  return (
    <footer className="mt-[var(--spacing-section)] border-t border-hairline">
      <Container className="py-[var(--spacing-section-sm)]">
        {/* Contact call-to-action — redundant on the contact page itself */}
        {showCta && (
          <div className="flex flex-col gap-8 border-b border-hairline pb-[var(--spacing-section-sm)] md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow mb-5">{t("footer.ctaEyebrow")}</p>
              <h2 className="text-display-1 text-balance">
                {t("footer.ctaTitle")}
              </h2>
              <p className="mt-4 max-w-md text-body-lg text-ink-soft">
                {t.rich("footer.ctaBody", { br: () => <br /> })}
              </p>
            </div>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 self-start rounded-[var(--radius-full)] bg-ink px-6 py-4 text-paper transition-colors duration-[var(--animate-duration-base)] hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:self-auto"
            >
              <span className="font-medium">{t("footer.ctaButton")}</span>
              <ArrowUpRight className="size-4 transition-transform duration-[var(--animate-duration-base)] ease-[var(--ease-out-quart)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        )}

        {/* Meta grid */}
        <div className="grid grid-cols-1 gap-10 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/" className="font-display text-xl tracking-tight text-ink">
              {site.name}
            </Link>
            <p className="mt-3 max-w-xs text-small text-ink-soft">{site.tagline}</p>
          </div>

          <nav aria-label={t("a11y.footerNav")}>
            <p className="eyebrow mb-4">{t("footer.siteHeading")}</p>
            <ul className="flex flex-col gap-2.5">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link-underline text-small text-ink-soft hover:text-ink"
                  >
                    {t(`nav.${item.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow mb-4">{t("footer.elsewhereHeading")}</p>
            <ul className="flex flex-col gap-2.5">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel={s.href.startsWith("http") ? "noreferrer noopener" : undefined}
                    className="link-underline text-small text-ink-soft hover:text-ink"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-hairline pt-6 text-[0.72rem] text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono uppercase tracking-[0.08em]">
            &copy; {year} {site.name}
          </p>
          <p className="font-mono uppercase tracking-[0.08em]">
            {site.location} &middot; {t("footer.builtWithIntent")}
          </p>
        </div>
      </Container>
    </footer>
  );
}
