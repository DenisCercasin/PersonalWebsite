import type { ReactNode } from "react";
import { ArrowDown } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  /** Optional slot rendered under the intro (e.g. filters, meta). */
  children?: ReactNode;
  /**
   * When set, the header fills the first viewport as its own section and
   * shows a down-arrow cue that scrolls to the element with this id.
   */
  scrollTo?: string;
  /** Label shown beside the scroll cue. Defaults to "Browse". */
  scrollLabel?: string;
  className?: string;
}

/** Consistent editorial masthead for top-level pages. */
export function PageHeader({
  eyebrow,
  title,
  intro,
  children,
  scrollTo,
  scrollLabel = "Browse",
  className,
}: PageHeaderProps) {
  return (
    <Container
      as="header"
      className={cn(
        "pt-8 md:pt-12",
        scrollTo
          ? "flex flex-col pb-10 md:min-h-[calc(100svh-5rem)]"
          : "pb-[var(--spacing-section-sm)]",
        className,
      )}
    >
      <div className={cn(scrollTo && "flex-1")}>
        <Reveal>
          <p className="eyebrow mb-6 flex items-center gap-2.5">
            <span className="inline-block h-px w-8 bg-accent" aria-hidden="true" />
            {eyebrow}
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="max-w-3xl text-display-1 text-balance">{title}</h1>
        </Reveal>
        {intro && (
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-body-lg text-ink-soft text-pretty">
              {intro}
            </p>
          </Reveal>
        )}
        {children && (
          <Reveal delay={0.15}>
            <div className="mt-8">{children}</div>
          </Reveal>
        )}
      </div>

      {scrollTo && (
        <Reveal delay={0.2}>
          <a
            href={`#${scrollTo}`}
            className="group mt-12 inline-flex items-center gap-3 self-start text-ink-soft transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <span className="font-mono text-[0.72rem] uppercase tracking-[0.12em]">
              {scrollLabel}
            </span>
            <span className="flex size-9 items-center justify-center rounded-full border border-hairline transition-colors group-hover:border-accent">
              <ArrowDown className="scroll-cue size-4" aria-hidden="true" />
            </span>
          </a>
        </Reveal>
      )}
    </Container>
  );
}
