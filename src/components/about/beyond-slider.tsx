import type { BeyondItem } from "@/content/bundle";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

/**
 * "Beyond the work" — a calm editorial grid rather than a swiping carousel.
 * Each item is a quiet card: a category label, a single accent figure, and a
 * short line. Everything is visible at once, so it reads like a page in a
 * profile, not a product slider. Items are passed in so the copy localizes.
 */
export function BeyondSlider({ items }: { items: BeyondItem[] }) {
  return (
    <Stagger className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-lg)] border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <StaggerItem key={item.title}>
          <article className="flex h-full flex-col justify-between gap-8 bg-paper-raised p-7 md:p-8">
            <div className="flex items-start justify-between gap-4">
              <span className="eyebrow">{item.kind}</span>
              {"stat" in item && item.stat && (
                <span className="flex flex-col items-end text-right">
                  <span className="whitespace-nowrap font-display text-display-2 leading-none text-accent">
                    {item.stat}
                  </span>
                  {item.statLabel && (
                    <span className="mt-1.5 text-small text-ink-muted">
                      {item.statLabel}
                    </span>
                  )}
                </span>
              )}
            </div>

            <div>
              <h3 className="whitespace-pre-line text-title text-ink">
                {item.title}
              </h3>
              <p className="mt-2 whitespace-pre-line text-body text-ink-soft text-pretty">
                {item.detail}
              </p>
            </div>
          </article>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
