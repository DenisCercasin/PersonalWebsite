"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import type { Article, ArticleCategory } from "@/content/types";
import { ArticleCard } from "./article-card";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

interface ArticlesExplorerProps {
  articles: Article[];
}

type Filter = "All" | ArticleCategory;

export function ArticlesExplorer({ articles }: ArticlesExplorerProps) {
  const t = useTranslations();
  const reduced = usePrefersReducedMotion();
  const categories = useMemo<Filter[]>(() => {
    const set = new Set<ArticleCategory>(articles.map((a) => a.category));
    return ["All", ...Array.from(set)];
  }, [articles]);

  const [active, setActive] = useState<Filter>("All");
  const filtered = useMemo(
    () => (active === "All" ? articles : articles.filter((a) => a.category === active)),
    [active, articles],
  );

  return (
    <div>
      <div
        role="tablist"
        aria-label={t("writing.filterLabel")}
        className="flex flex-wrap gap-2"
      >
        {categories.map((cat) => {
          const isActive = cat === active;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(cat)}
              className={cn(
                "rounded-[var(--radius-full)] border px-4 py-2 text-small font-medium transition-colors duration-[var(--animate-duration-base)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                isActive
                  ? "border-ink bg-ink text-paper"
                  : "border-hairline-strong text-ink-soft hover:border-ink hover:text-ink",
              )}
            >
              {cat === "All" ? t("common.filterAll") : t(`categories.${cat}`)}
            </button>
          );
        })}
      </div>

      <div className="mt-8 border-b border-hairline">
        <AnimatePresence mode="popLayout" initial={false}>
          {filtered.map((article) => (
            <motion.div
              key={article.slug}
              layout={!reduced}
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="max-sm:[&:not(:first-child)]:before:mx-auto max-sm:[&:not(:first-child)]:before:block max-sm:[&:not(:first-child)]:before:w-1/2 max-sm:[&:not(:first-child)]:before:border-t max-sm:[&:not(:first-child)]:before:border-dashed max-sm:[&:not(:first-child)]:before:border-ink-muted max-sm:[&:not(:first-child)]:before:content-['']"
            >
              <ArticleCard article={article} variant="row" />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 text-body text-ink-soft">{t("writing.empty")}</p>
      )}
    </div>
  );
}
