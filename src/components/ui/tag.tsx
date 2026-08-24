import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface TagProps {
  children: ReactNode;
  className?: string;
  variant?: "outline" | "solid" | "quiet";
}

/** Small category / technology chip. */
export function Tag({ children, className, variant = "outline" }: TagProps) {
  const variants = {
    outline: "border border-hairline-strong text-ink-soft",
    solid: "bg-ink text-paper",
    quiet: "bg-neutral-100 text-ink-soft",
  } as const;

  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-[var(--radius-full)] px-2.5 py-1 font-mono text-[0.7rem] uppercase tracking-[0.08em]",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}

interface StatusDotProps {
  /** Canonical status value — drives the dot state (kept in English). */
  status: string;
  /** Localized text to display; defaults to the raw status. */
  label?: string;
  className?: string;
}

/** A small labelled status indicator (Live / In progress / etc.). */
export function StatusIndicator({ status, label, className }: StatusDotProps) {
  const live = status.toLowerCase() === "live" || status.toLowerCase() === "in progress";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-ink-soft",
        className,
      )}
    >
      <span
        className={cn(
          "size-1.5 rounded-full",
          live ? "bg-accent" : "bg-neutral-400",
        )}
        aria-hidden="true"
      />
      {label ?? status}
    </span>
  );
}
