"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { primaryNav, site, socials } from "@/content/site";
import { Container } from "./container";

export function Footer() {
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
              <p className="eyebrow mb-5">Get in touch</p>
              <h2 className="text-display-1 text-balance">
                Have a problem worth solving?
              </h2>
              <p className="mt-4 max-w-md text-body-lg text-ink-soft">
                I&rsquo;m open to a 6-month internship from January 2027. <br />If our interests overlap,
                I&rsquo;d be glad to hear from you.
              </p>
            </div>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 self-start rounded-[var(--radius-full)] bg-ink px-6 py-4 text-paper transition-colors duration-[var(--animate-duration-base)] hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:self-auto"
            >
              <span className="font-medium">Start a conversation</span>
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

          <nav aria-label="Footer">
            <p className="eyebrow mb-4">Site</p>
            <ul className="flex flex-col gap-2.5">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link-underline text-small text-ink-soft hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow mb-4">Elsewhere</p>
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
            {site.location} &middot; Built with intent
          </p>
        </div>
      </Container>
    </footer>
  );
}
