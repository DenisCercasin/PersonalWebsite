import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/motion/reveal";
import { CoverImage } from "@/components/media/cover-image";
import { Tag } from "@/components/ui/tag";
import { TextLink } from "@/components/ui/text-link";
import { ArticleBody } from "@/components/writing/article-body";
import { ArticleCard } from "@/components/cards/article-card";
import { getArticle, getArticles, getRelatedArticles } from "@/content";
import { site } from "@/content/site";
import { routing } from "@/i18n/routing";
import { formatLongDate, readingTimeFromWords } from "@/lib/utils";

export function generateStaticParams() {
  return getArticles(routing.defaultLocale).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const article = getArticle(locale, slug);
  if (!article) return {};
  const path = `/writing/${article.slug}`;
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: locale === "en" ? path : `/${locale}${path}` },
    openGraph: {
      type: "article",
      title: `${article.title} — ${site.name}`,
      description: article.excerpt,
      publishedTime: article.date,
      authors: [site.name],
      images: [{ url: article.cover.src, alt: article.cover.alt }],
    },
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("articleDetail");

  const article = getArticle(locale, slug);
  if (!article) notFound();

  const related = getRelatedArticles(locale, slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    author: { "@type": "Person", name: site.name, url: site.url },
    image: article.cover.src,
    articleSection: article.category,
    wordCount: article.words,
  };

  return (
    <article>
      {/* Header */}
      <Container width="content" className="pt-10 md:pt-14">
        <Reveal>
          <Link
            href="/writing"
            className="group inline-flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.08em] text-ink-soft transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
            {t("back")}
          </Link>
        </Reveal>

        <div className="mx-auto mt-10 max-w-[var(--container-prose)]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[0.72rem] uppercase tracking-[0.06em] text-ink-muted">
            <Tag>{article.category}</Tag>
            <span>{formatLongDate(article.date)}</span>
            <span aria-hidden="true">&middot;</span>
            <span>{readingTimeFromWords(article.words)}</span>
          </div>

          <Reveal delay={0.05}>
            <h1 className="mt-6 text-display-1 text-balance">{article.title}</h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-subtitle text-ink-soft text-pretty">
              {article.subtitle}
            </p>
          </Reveal>
        </div>
      </Container>

      {/* Cover */}
      <Container width="content" className="mt-12">
        <Reveal>
          <CoverImage
            src={article.cover.src}
            alt={article.cover.alt}
            ratio={article.cover.ratio ?? "16/9"}
            priority
            sizes="(min-width: 1024px) 72rem, 100vw"
          />
        </Reveal>
      </Container>

      {/* Body */}
      <Container width="content" className="mt-[var(--spacing-section-sm)]">
        <div className="mx-auto max-w-[var(--container-prose)]">
          <ArticleBody blocks={article.body} />

          {/* References */}
          {article.references && article.references.length > 0 && (
            <section className="mt-16 border-t border-hairline pt-8">
              <p className="eyebrow mb-5">{t("references")}</p>
              <ol className="flex flex-col gap-3">
                {article.references.map((ref, i) => (
                  <li key={i} className="flex gap-4 text-small text-ink-soft">
                    <span className="font-mono text-[0.72rem] text-ink-muted tabular">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {ref.href ? (
                      <TextLink
                        href={ref.href}
                        external={ref.href.startsWith("http")}
                        arrow={ref.href.startsWith("http") ? "up-right" : "right"}
                      >
                        {ref.label}
                      </TextLink>
                    ) : (
                      <span>{ref.label}</span>
                    )}
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* Byline */}
          <div className="mt-16 flex items-center gap-4 border-t border-hairline pt-8">
            <div className="flex size-12 items-center justify-center rounded-full bg-ink font-display text-paper">
              DC
            </div>
            <div>
              <p className="text-body font-medium text-ink">{site.name}</p>
              <p className="text-small text-ink-soft">{site.tagline}</p>
            </div>
          </div>
        </div>
      </Container>

      {/* Related */}
      {related.length > 0 && (
        <Container className="mt-[var(--spacing-section)] border-t border-hairline pt-14">
          <p className="eyebrow mb-10 flex items-center gap-2.5">
            <span className="inline-block h-px w-8 bg-accent" aria-hidden="true" />
            {t("keepReading")}
          </p>
          <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2">
            {related.map((a) => (
              <ArticleCard key={a.slug} article={a} variant="compact" />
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
