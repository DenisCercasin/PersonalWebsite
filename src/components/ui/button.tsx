import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-[var(--radius-full)] font-sans font-medium transition-[background-color,color,border-color,transform] duration-[var(--animate-duration-base)] ease-[var(--ease-out-quart)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-paper hover:bg-neutral-800 active:translate-y-px",
  secondary:
    "border border-hairline-strong bg-transparent text-ink hover:border-ink hover:bg-neutral-100 active:translate-y-px",
  ghost: "bg-transparent text-ink hover:bg-neutral-100",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-small",
  md: "h-12 px-6 text-[0.95rem]",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  withArrow?: boolean;
}

type ButtonAsButton = CommonProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof CommonProps> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps & {
  href: string;
  external?: boolean;
};

function Arrow() {
  return (
    <ArrowUpRight
      className="size-[1.05em] transition-transform duration-[var(--animate-duration-base)] ease-[var(--ease-out-quart)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      aria-hidden="true"
    />
  );
}

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const variant = props.variant ?? "primary";
  const size = props.size ?? "md";
  const classes = cn(base, variants[variant], sizes[size], props.className);

  if ("href" in props && props.href) {
    const { href, external, withArrow, children } = props;
    if (external) {
      return (
        <a href={href} target="_blank" rel="noreferrer noopener" className={classes}>
          {children}
          {withArrow && <Arrow />}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
        {withArrow && <Arrow />}
      </Link>
    );
  }

  const {
    variant: _v,
    size: _s,
    className: _c,
    withArrow,
    children,
    type = "button",
    ...rest
  } = props as ButtonAsButton;

  return (
    <button type={type} className={classes} {...rest}>
      {children}
      {withArrow && <Arrow />}
    </button>
  );
}
