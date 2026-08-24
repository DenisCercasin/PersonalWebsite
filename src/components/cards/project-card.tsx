import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Project } from "@/content/types";
import { StatusIndicator, Tag } from "@/components/ui/tag";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  /** "feature" = large hero card; "compact" = index-row card. */
  variant?: "feature" | "compact";
  index?: number;
  priority?: boolean;
}

export function ProjectCard({
  project,
  variant = "feature",
  index,
  priority = false,
}: ProjectCardProps) {
  const t = useTranslations("common");
  const tCat = useTranslations("categories");
  const tStatus = useTranslations("statuses");
  const href = `/projects/${project.slug}`;

  if (variant === "compact") {
    return (
      <Link
        href={href}
        className="group block rounded-[var(--radius-lg)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <article className="flex flex-col gap-5">
          <div
            className="cover-frame relative overflow-hidden rounded-[var(--radius-md)] border border-ink"
            style={{ aspectRatio: project.cover.ratio ?? "16/10" }}
          >
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              fill
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
              priority={priority}
              className="object-cover transition-transform duration-[var(--animate-duration-slow)] ease-[var(--ease-out-quart)] group-hover:scale-[1.03]"
            />
          </div>
          <div>
            <div className="mb-2 flex items-center gap-3">
              <Tag>{tCat(project.category)}</Tag>
              <span className="font-mono text-[0.7rem] tracking-[0.06em] text-ink-muted tabular">
                {project.year}
              </span>
            </div>
            <h3 className="text-title text-ink">{project.title}</h3>
            <p className="mt-2 text-small text-ink-soft">{project.summary}</p>
          </div>
        </article>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className="group block rounded-[var(--radius-lg)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <article className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-14">
        <div className="lg:col-span-7">
          <div
            className="cover-frame relative overflow-hidden rounded-[var(--radius-lg)] border border-ink"
            style={{ aspectRatio: project.cover.ratio ?? "16/10" }}
          >
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              priority={priority}
              className="object-cover transition-transform duration-[var(--animate-duration-slower)] ease-[var(--ease-out-quart)] group-hover:scale-[1.03]"
            />
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="flex items-center gap-3">
            {typeof index === "number" && (
              <span className="font-mono text-[0.7rem] text-ink-muted tabular">
                {String(index).padStart(2, "0")}
              </span>
            )}
            <Tag>{tCat(project.category)}</Tag>
            <StatusIndicator
              status={project.status}
              label={tStatus(project.status)}
            />
          </div>

          <h3 className="mt-5 flex items-start gap-2 text-display-2 text-ink">
            <span className="text-balance">{project.title}</span>
            <ArrowUpRight
              className="mt-2 size-6 shrink-0 text-ink-muted transition-transform duration-[var(--animate-duration-base)] ease-[var(--ease-out-quart)] group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent"
              aria-hidden="true"
            />
          </h3>

          <p className="mt-4 max-w-md text-body-lg text-ink-soft text-pretty">
            {project.summary}
          </p>

          <dl className="mt-7 grid grid-cols-2 gap-x-8 gap-y-4 border-t border-hairline pt-6">
            <div>
              <dt className="eyebrow mb-1.5">{t("role")}</dt>
              <dd className="text-small text-ink">{project.role}</dd>
            </div>
            <div>
              <dt className="eyebrow mb-1.5">{t("year")}</dt>
              <dd className="text-small text-ink tabular">{project.year}</dd>
            </div>
            <div className="col-span-2">
              <dt className="eyebrow mb-1.5">{t("builtWith")}</dt>
              <dd className="flex flex-wrap gap-1.5">
                {project.stack.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="text-small text-ink-soft after:mx-1.5 after:text-hairline-strong after:content-['/'] last:after:content-['']"
                  >
                    {tech}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </article>
    </Link>
  );
}

interface ExperimentRowProps {
  project: Project;
}

/** Lighter list row for smaller experiments. */
export function ExperimentRow({ project }: ExperimentRowProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={cn(
        "group grid grid-cols-12 items-baseline gap-4 border-t border-hairline py-6 transition-colors hover:bg-neutral-100/60 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent",
      )}
    >
      <span className="col-span-12 flex items-center gap-3 sm:col-span-5">
        <span className="font-display text-title text-ink">{project.title}</span>
        <ArrowUpRight className="size-4 text-ink-muted transition-transform duration-[var(--animate-duration-base)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
      </span>
      <span className="col-span-8 text-small text-ink-soft sm:col-span-5">
        {project.summary}
      </span>
      <span className="col-span-4 text-right font-mono text-[0.72rem] tracking-[0.06em] text-ink-muted tabular sm:col-span-2">
        {project.year}
      </span>
    </Link>
  );
}
