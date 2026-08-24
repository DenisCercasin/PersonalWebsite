import { Fragment } from "react";
import type { TimelineItem } from "@/content/types";
import { Reveal } from "@/components/motion/reveal";

interface TimelineProps {
  items: TimelineItem[];
}

/** Render text with **bold** segments emphasised — used to highlight key numbers. */
function withEmphasis(text: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold text-ink">
        {part}
      </strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

/** Vertical timeline of roles/education with a hairline rail and highlights. */
export function Timeline({ items }: TimelineProps) {
  return (
    <ol className="relative">
      {items.map((item, i) => (
        <Reveal as="li" key={item.id} delay={i * 0.04}>
          <div
            className={`grid grid-cols-1 gap-4 py-9 md:grid-cols-12 md:gap-8 ${
            i === 0 ? "" : "border-t border-hairline"
          }`}>
            <div className="md:col-span-3">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-ink-soft tabular">
                {item.start} &mdash; {item.end}
              </p>
              {item.location && (
                <p className="mt-1 text-small text-ink-muted">{item.location}</p>
              )}
            </div>

            <div className="md:col-span-9">
              <h3 className="text-title text-ink">{item.role}</h3>
              <p className="mt-0.5 text-body text-accent">{item.organization}</p>
              <p className="mt-3 max-w-2xl text-body text-ink-soft text-pretty">
                {withEmphasis(item.summary)}
              </p>
              {item.highlights && item.highlights.length > 0 && (
                <ul className="mt-5 flex flex-col gap-2.5">
                  {item.highlights.map((h) => (
                    <li
                      key={h}
                      className="relative max-w-2xl pl-5 text-small text-ink-soft before:absolute before:left-0 before:top-[0.6em] before:h-px before:w-2.5 before:bg-accent"
                    >
                      {withEmphasis(h)}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
