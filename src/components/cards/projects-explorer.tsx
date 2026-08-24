"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import type { Project, ProjectCategory } from "@/content/types";
import { ProjectCard } from "./project-card";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

interface ProjectsExplorerProps {
  projects: Project[];
}

type Filter = "All" | ProjectCategory;

export function ProjectsExplorer({ projects }: ProjectsExplorerProps) {
  const t = useTranslations();
  const reduced = usePrefersReducedMotion();
  const categories = useMemo<Filter[]>(() => {
    const set = new Set<ProjectCategory>(projects.map((p) => p.category));
    return ["All", ...Array.from(set)];
  }, [projects]);

  const [active, setActive] = useState<Filter>("All");

  const filtered = useMemo(
    () => (active === "All" ? projects : projects.filter((p) => p.category === active)),
    [active, projects],
  );

  return (
    <div>
      {/* Filter chips */}
      <div
        role="tablist"
        aria-label={t("projects.filterLabel")}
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

      {/* Grid */}
      <motion.div
        layout={!reduced}
        className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project, i) => (
            <motion.div
              key={project.slug}
              layout={!reduced}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="max-sm:[&:not(:first-child)]:before:mx-auto max-sm:[&:not(:first-child)]:before:mb-12 max-sm:[&:not(:first-child)]:before:block max-sm:[&:not(:first-child)]:before:w-1/1 max-sm:[&:not(:first-child)]:before:border-t max-sm:[&:not(:first-child)]:before:border-dashed max-sm:[&:not(:first-child)]:before:border-ink-muted max-sm:[&:not(:first-child)]:before:content-['']"
            >
              <ProjectCard project={project} variant="compact" priority={i < 3} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <p className="mt-12 text-body text-ink-soft">{t("projects.empty")}</p>
      )}
    </div>
  );
}
