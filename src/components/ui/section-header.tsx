import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { TextLink } from "./text-link";

interface SectionHeaderProps {
  /** Small mono eyebrow, often an index like "01 / Selected work". */
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  /** Optional trailing link, e.g. "All projects". */
  action?: { label: string; href: string };
  className?: string;
  align?: "start" | "between";
}

/** Standard editorial section header: eyebrow, title, optional intro + action. */
export function SectionHeader({
  eyebrow,
  title,
  intro,
  action,
  className,
  align = "between",
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        align === "between" &&
          "md:flex-row md:items-end md:justify-between md:gap-10",
        className,
      )}
    >
      <div className="max-w-2xl">
        {eyebrow && (
          <p className="eyebrow mb-4 flex items-center gap-2">
            <span className="inline-block h-px w-6 bg-accent" aria-hidden="true" />
            {eyebrow}
          </p>
        )}
        <h2 className="text-display-2 text-balance">{title}</h2>
        {intro && (
          <p className="mt-4 max-w-xl text-body-lg text-ink-soft text-pretty">
            {intro}
          </p>
        )}
      </div>
      {action && (
        <div className="shrink-0 md:pb-2">
          <TextLink href={action.href} arrow="right">
            {action.label}
          </TextLink>
        </div>
      )}
    </div>
  );
}
