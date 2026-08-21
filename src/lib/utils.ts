import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge conditional class names and dedupe conflicting Tailwind utilities. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format an ISO date (YYYY-MM-DD) as e.g. "March 2025". */
export function formatMonthYear(iso: string): string {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
}

/** Format an ISO date as e.g. "14 March 2025". */
export function formatLongDate(iso: string): string {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** Estimate reading time from a word count (200 wpm). */
export function readingTimeFromWords(words: number): string {
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

/** Stable two-digit index label, e.g. 3 -> "03". */
export function pad2(n: number): string {
  return String(n).padStart(2, "0");
}
