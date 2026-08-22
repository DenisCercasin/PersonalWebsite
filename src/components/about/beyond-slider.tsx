"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { beyond } from "@/content/about";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const EASE_OUT_QUART = (t: number) => 1 - Math.pow(1 - t, 4);

/**
 * A horizontal, scroll-snapping slider for the "beyond the work" items.
 * Native scroll drives the motion (so touch + trackpad drag work for free);
 * the buttons, dots, and arrow keys nudge the same scroll position. The active
 * index is derived from whichever card is nearest the container's left edge.
 */
export function BeyondSlider() {
  const trackRef = useRef<HTMLUListElement>(null);
  const rafRef = useRef<number | null>(null);
  // While a button/dot-driven animation runs we treat the target index as
  // authoritative, so the scroll handler doesn't fight it frame-by-frame.
  const programmaticRef = useRef(false);
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const sync = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.children) as HTMLElement[];
    if (cards.length === 0) return;

    const edge = track.scrollLeft;
    const start = edge <= 4;
    const end = edge + track.clientWidth >= track.scrollWidth - 4;
    setAtStart(start);
    setAtEnd(end);

    // During a programmatic scroll the intended index already won — leave it.
    if (programmaticRef.current) return;

    // Free scroll: the active card is the one nearest the left edge, but the
    // last card can never reach the edge, so pin the ends explicitly.
    if (start) return setActive(0);
    if (end) return setActive(cards.length - 1);

    let nearest = 0;
    let best = Infinity;
    cards.forEach((card, i) => {
      const dist = Math.abs(card.offsetLeft - track.offsetLeft - edge);
      if (dist < best) {
        best = dist;
        nearest = i;
      }
    });
    setActive(nearest);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    sync();
    track.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      track.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [sync]);

  const scrollToIndex = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;
      const clamped = Math.max(0, Math.min(index, beyond.length - 1));
      const card = track.children[clamped] as HTMLElement | undefined;
      if (!card) return;

      // The intended card is authoritative for the counter/dots, even when it
      // can't align to the left edge (the last cards share the end position).
      setActive(clamped);

      // Clamp the target to the real scrollable range so the last card can't
      // request a position past the end (which would read as "not moved").
      const max = track.scrollWidth - track.clientWidth;
      const target = Math.min(card.offsetLeft - track.offsetLeft, max);

      if (rafRef.current) cancelAnimationFrame(rafRef.current);

      if (reduced) {
        track.scrollLeft = target;
        return;
      }

      // Animate the scroll ourselves rather than relying on native
      // `behavior: "smooth"`, which fights `scroll-snap-type: mandatory`.
      const start = track.scrollLeft;
      const distance = target - start;
      if (Math.abs(distance) < 1) return;
      const duration = 420;
      let startTime: number | null = null;
      programmaticRef.current = true;

      const step = (now: number) => {
        if (startTime === null) startTime = now;
        const t = Math.min((now - startTime) / duration, 1);
        track.scrollLeft = start + distance * EASE_OUT_QUART(t);
        if (t < 1) {
          rafRef.current = requestAnimationFrame(step);
        } else {
          rafRef.current = null;
          programmaticRef.current = false;
        }
      };
      rafRef.current = requestAnimationFrame(step);
    },
    [reduced],
  );

  // Cancel any in-flight animation on unmount.
  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div className="mt-12">
      {/* Controls row: index counter + prev/next */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <span className="font-mono text-[0.72rem] tabular text-ink-muted">
          <span className="text-ink">{String(active + 1).padStart(2, "0")}</span>
          <span className="mx-1">/</span>
          {String(beyond.length).padStart(2, "0")}
        </span>
        <div className="flex gap-2">
          <SliderButton
            label="Previous"
            disabled={atStart}
            onClick={() => scrollToIndex(active - 1)}
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
          </SliderButton>
          <SliderButton
            label="Next"
            disabled={atEnd}
            onClick={() => scrollToIndex(active + 1)}
          >
            <ArrowRight className="size-4" aria-hidden="true" />
          </SliderButton>
        </div>
      </div>

      <ul
        ref={trackRef}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:-mx-6 md:px-6"
        style={{ scrollbarWidth: "none" }}
        tabIndex={0}
        role="listbox"
        aria-label="Things beyond the work"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            scrollToIndex(active + 1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            scrollToIndex(active - 1);
          }
        }}
      >
        {beyond.map((item, i) => (
          <li
            key={item.title}
            role="option"
            aria-selected={i === active}
            className="flex w-[85%] shrink-0 snap-start flex-col justify-between rounded-[var(--radius-lg)] border border-hairline bg-paper-raised p-7 sm:w-[22rem] md:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="eyebrow">{item.kind}</span>
              <span className="font-mono text-[0.72rem] tabular text-ink-muted">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>

            {"stat" in item && item.stat ? (
              <div className="mt-8 flex items-baseline gap-3">
                <span className="font-display text-display-2 leading-none text-accent">
                  {item.stat}
                </span>
                <span className="text-small text-ink-muted">{item.statLabel}</span>
              </div>
            ) : (
              <span className="mt-8 inline-block h-px w-10 bg-accent" aria-hidden="true" />
            )}

            <div className="mt-5">
              <h3 className="whitespace-pre-line text-title text-ink">{item.title}</h3>
              <p className="mt-2 whitespace-pre-line text-body text-ink-soft text-pretty">
                {item.detail}
              </p>
            </div>
          </li>
        ))}
      </ul>

      {/* Progress dots */}
      <div className="mt-6 flex justify-center gap-2" role="presentation">
        {beyond.map((item, i) => (
          <button
            key={item.title}
            type="button"
            aria-label={`Go to ${item.title}`}
            aria-current={i === active}
            onClick={() => scrollToIndex(i)}
            className={cn(
              "h-1.5 rounded-full transition-all duration-[var(--animate-duration-base)] ease-[var(--ease-out-quart)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
              i === active ? "w-6 bg-accent" : "w-1.5 bg-hairline-strong hover:bg-ink-muted",
            )}
          />
        ))}
      </div>
    </div>
  );
}

function SliderButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="flex size-10 items-center justify-center rounded-full border border-hairline-strong text-ink-soft transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-hairline-strong disabled:hover:text-ink-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {children}
    </button>
  );
}
