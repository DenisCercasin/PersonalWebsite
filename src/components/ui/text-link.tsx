import type { ReactNode } from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

interface TextLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
  /** Append a directional arrow. "up-right" for external, "right" for in-site. */
  arrow?: "up-right" | "right" | "none";
}

/**
 * Inline text link with an animated underline that draws in on hover/focus.
 * The optional arrow nudges on hover to reinforce direction.
 */
export function TextLink({
  href,
  children,
  className,
  external,
  arrow = "none",
}: TextLinkProps) {
  const content = (
    <span
      className={cn(
        "group/link inline-flex items-baseline gap-1 font-medium text-ink",
        className,
      )}
    >
      <span className="link-underline">{children}</span>
      {arrow === "up-right" && (
        <ArrowUpRight
          className="size-[0.95em] translate-y-[0.1em] text-ink-soft transition-transform duration-[var(--animate-duration-base)] ease-[var(--ease-out-quart)] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
          aria-hidden="true"
        />
      )}
      {arrow === "right" && (
        <ArrowRight
          className="size-[0.95em] translate-y-[0.05em] text-ink-soft transition-transform duration-[var(--animate-duration-base)] ease-[var(--ease-out-quart)] group-hover/link:translate-x-1"
          aria-hidden="true"
        />
      )}
    </span>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer noopener"
        className="rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className="rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      {content}
    </Link>
  );
}
