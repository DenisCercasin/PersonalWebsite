import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { ContactForm } from "@/components/forms/contact-form";
import { Reveal } from "@/components/motion/reveal";
import { site, socials } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Denis Cercasin — open to internships and collaborations across software, AI, and product for 2026.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <Container as="section" className="pb-[var(--spacing-section-sm)] pt-16 md:pt-20">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: intro + direct links */}
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow mb-6 flex items-center gap-2.5">
              <span className="inline-block h-px w-8 bg-accent" aria-hidden="true" />
              Contact
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="text-display-1 text-balance">
              Let’s find out if our interests overlap.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-body-lg text-ink-soft text-pretty">
              I&rsquo;m open to a 6-month internship from January 2027. <br />
              I&rsquo;m particularly interested in roles at the intersection of technology, product, and business.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <ul className="mt-10 flex flex-col border-t border-hairline">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      s.href.startsWith("http")
                        ? "noreferrer noopener"
                        : undefined
                    }
                    className="group flex items-center justify-between border-b border-hairline py-4 transition-colors hover:text-accent"
                  >
                    <span className="text-body font-medium text-ink group-hover:text-accent">
                      {s.label}
                    </span>
                    <span className="flex items-center gap-2 text-small text-ink-soft">
                      {s.handle}
                      <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Right: form */}
        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal delay={0.1}>
            <p className="eyebrow mb-6">Or send a note</p>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </Container>
  );
}
