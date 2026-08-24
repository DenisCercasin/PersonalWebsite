import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/motion/reveal";
import { CoverImage } from "@/components/media/cover-image";
import { StatusIndicator, Tag } from "@/components/ui/tag";
import { TextLink } from "@/components/ui/text-link";
import { ProjectCard } from "@/components/cards/project-card";
import { getProject, getProjects, getRelatedProjects } from "@/content";
import { site } from "@/content/site";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  // Slugs are shared across locales; the [locale] segment is expanded by the
  // parent layout's generateStaticParams.
  return getProjects(routing.defaultLocale).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProject(locale, slug);
  if (!project) return {};
  const path = `/projects/${project.slug}`;
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: locale === "en" ? path : `/${locale}${path}` },
    openGraph: {
      title: `${project.title} — ${site.name}`,
      description: project.summary,
      type: "article",
      images: [{ url: project.cover.src, alt: project.cover.alt }],
    },
  };
}

/** Two-column case-study section: sticky label + content column. */
function CaseSection({
  label,
  title,
  children,
}: {
  label: string;
  title?: string;
  children: ReactNode;
}) {
  return (
    <Reveal
      as="section"
      className="grid grid-cols-1 gap-6 border-t border-hairline py-[var(--spacing-section-sm)] md:grid-cols-12 md:gap-10"
    >
      <div className="md:col-span-3">
        <p className="eyebrow md:sticky md:top-28">{label}</p>
      </div>
      <div className="md:col-span-9">
        {title && (
          <h2 className="mb-6 max-w-2xl text-display-2 text-balance">{title}</h2>
        )}
        {children}
      </div>
    </Reveal>
  );
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("projectDetail");
  const tCat = await getTranslations("categories");
  const tStatus = await getTranslations("statuses");

  const project = getProject(locale, slug);
  if (!project) notFound();

  const related = getRelatedProjects(locale, slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    abstract: project.summary,
    creator: { "@type": "Person", name: site.name },
    dateCreated: String(project.year),
    keywords: project.stack.join(", "),
    about: project.category,
  };

  return (
    <article>
      {/* Header */}
      <Container className="pt-10 md:pt-14">
        <Reveal>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.08em] text-ink-soft transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
            {t("back")}
          </Link>
        </Reveal>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Tag>{tCat(project.category)}</Tag>
          <StatusIndicator
            status={project.status}
            label={tStatus(project.status)}
          />
          <span className="font-mono text-[0.72rem] tracking-[0.06em] text-ink-muted tabular">
            {project.year}
          </span>
        </div>

        <Reveal delay={0.05}>
          <h1 className="mt-6 max-w-4xl text-hero text-balance">{project.title}</h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-7 max-w-2xl text-body-lg text-ink-soft text-pretty">
            {project.overview}
          </p>
        </Reveal>

        {/* Meta bar */}
        <Reveal delay={0.15}>
          <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-hairline pt-8 sm:grid-cols-4">
            <div>
              <dt className="eyebrow mb-2">{t("role")}</dt>
              <dd className="text-small text-ink">{project.role}</dd>
            </div>
            <div>
              <dt className="eyebrow mb-2">{t("year")}</dt>
              <dd className="text-small text-ink tabular">{project.year}</dd>
            </div>
            <div>
              <dt className="eyebrow mb-2">{t("status")}</dt>
              <dd className="text-small text-ink">{tStatus(project.status)}</dd>
            </div>
            <div>
              <dt className="eyebrow mb-2">{t("category")}</dt>
              <dd className="text-small text-ink">{tCat(project.category)}</dd>
            </div>
            <div className="col-span-2 sm:col-span-4">
              <dt className="eyebrow mb-2">{t("tools")}</dt>
              <dd className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <Tag key={tech} variant="quiet">
                    {tech}
                  </Tag>
                ))}
              </dd>
            </div>
            {project.links && project.links.length > 0 && (
              <div className="col-span-2 sm:col-span-4">
                <dt className="eyebrow mb-2">{t("links")}</dt>
                <dd className="flex flex-wrap gap-5">
                  {project.links.map((link) => (
                    <TextLink
                      key={link.href}
                      href={link.href}
                      external={link.href.startsWith("http")}
                      arrow="up-right"
                    >
                      {link.label}
                    </TextLink>
                  ))}
                </dd>
              </div>
            )}
          </dl>
        </Reveal>
      </Container>

      {/* Cover */}
      <Container className="mt-14">
        <Reveal>
          <CoverImage
            src={project.cover.src}
            alt={project.cover.alt}
            ratio={project.cover.ratio ?? "16/9"}
            priority
            sizes="(min-width: 1024px) 80vw, 100vw"
            className="border border-ink"
          />
        </Reveal>
      </Container>

      {/* Body */}
      <Container className="mt-[var(--spacing-section)]">
        {project.problem && (
          <CaseSection label={t("problem")}>
            <p className="max-w-2xl text-title font-display leading-snug text-ink text-pretty">
              {project.problem}
            </p>
          </CaseSection>
        )}

        {project.context && (
          <CaseSection label={t("context")}>
            <p className="prose">{project.context}</p>
          </CaseSection>
        )}

        {project.process && project.process.length > 0 && (
          <CaseSection label={t("process")}>
            <div className="flex flex-col gap-12">
              {project.process.map((block) => (
                <div key={block.heading}>
                  <h3 className="text-title text-ink">{block.heading}</h3>
                  <div className="prose mt-4">
                    {block.body.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                  {block.list && (
                    <ul className="mt-5 flex flex-col gap-2.5">
                      {block.list.map((item) => (
                        <li
                          key={item}
                          className="relative max-w-2xl pl-5 text-body text-ink-soft before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-accent"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </CaseSection>
        )}

        {project.research && project.research.length > 0 && (
          <CaseSection label={t("research")}>
            <ul className="flex flex-col gap-5">
              {project.research.map((item, i) => (
                <li key={i} className="flex gap-5 border-b border-hairline pb-5">
                  <span className="font-mono text-[0.72rem] text-ink-muted tabular">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="max-w-2xl text-body text-ink-soft">{item}</span>
                </li>
              ))}
            </ul>
          </CaseSection>
        )}

        {project.decisions && project.decisions.length > 0 && (
          <CaseSection label={t("decisions")}>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              {project.decisions.map((d) => (
                <div key={d.title} className="border-t border-ink pt-5">
                  <h3 className="text-subtitle font-display text-ink">{d.title}</h3>
                  <p className="mt-2 text-body text-ink-soft text-pretty">{d.detail}</p>
                </div>
              ))}
            </div>
          </CaseSection>
        )}

        {project.implementation && project.implementation.length > 0 && (
          <CaseSection label={t("implementation")}>
            <div className="flex flex-col gap-12">
              {project.implementation.map((block) => (
                <div key={block.heading}>
                  <h3 className="text-title text-ink">{block.heading}</h3>
                  <div className="prose mt-4">
                    {block.body.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CaseSection>
        )}

        {/* Gallery */}
        {project.gallery && project.gallery.length > 0 && (
          <CaseSection label={t("gallery")}>
            <div className="flex flex-col gap-10">
              {project.gallery.map((img) => (
                <figure key={img.src}>
                  <div
                    className="cover-frame relative overflow-hidden rounded-[var(--radius-lg)]"
                    style={{ aspectRatio: img.ratio ?? "16/10" }}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(min-width: 1024px) 70vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  {img.caption && (
                    <figcaption className="mt-3 font-mono text-[0.72rem] uppercase tracking-[0.04em] text-ink-muted">
                      {img.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </CaseSection>
        )}

        {project.outcomes && project.outcomes.length > 0 && (
          <CaseSection label={t("outcomes")}>
            <ul className="flex flex-col gap-6">
              {project.outcomes.map((item, i) => (
                <li key={i} className="flex items-baseline gap-5">
                  <span
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  <span className="max-w-2xl text-subtitle font-display text-ink text-pretty">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </CaseSection>
        )}

        {project.lessons && project.lessons.length > 0 && (
          <CaseSection label={t("lessons")}>
            <ul className="flex flex-col gap-4">
              {project.lessons.map((item, i) => (
                <li
                  key={i}
                  className="relative max-w-2xl pl-5 text-body-lg text-ink-soft before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-2.5 before:bg-accent"
                >
                  {item}
                </li>
              ))}
            </ul>
          </CaseSection>
        )}
      </Container>

      {/* Related */}
      {related.length > 0 && (
        <Container className="mt-[var(--spacing-section)] border-t border-hairline pt-14">
          <p className="eyebrow mb-10 flex items-center gap-2.5">
            <span className="inline-block h-px w-8 bg-accent" aria-hidden="true" />
            {t("related")}
          </p>
          <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2">
            {related.map((p) => (
              <ProjectCard key={p.slug} project={p} variant="compact" />
            ))}
          </div>
        </Container>
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </article>
  );
}
