import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Width = "prose" | "content" | "wide" | "full";

const widthClass: Record<Width, string> = {
  prose: "max-w-[var(--container-prose)]",
  content: "max-w-[var(--container-content)]",
  wide: "max-w-[var(--container-wide)]",
  full: "max-w-none",
};

interface ContainerProps {
  children: ReactNode;
  className?: string;
  width?: Width;
  as?: ElementType;
  id?: string;
}

/** Centered content container with the standard responsive gutter. */
export function Container({
  children,
  className,
  width = "wide",
  as: Tag = "div",
  id,
}: ContainerProps) {
  return (
    <Tag
      id={id}
      className={cn(
        "mx-auto w-full px-[var(--spacing-gutter)]",
        widthClass[width],
        className,
      )}
    >
      {children}
    </Tag>
  );
}
