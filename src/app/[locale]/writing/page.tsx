import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeader } from "@/components/ui/section-header";
import { ArticleCard } from "@/components/cards/article-card";
import { ArticlesExplorer } from "@/components/cards/articles-explorer";
import { Reveal } from "@/components/motion/reveal";
import { getArticles, getFeaturedArticle } from "@/content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "writing" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: {
      canonical: locale === "en" ? "/writing" : `/${locale}/writing`,
    },
  };
}

export default async function WritingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("writing");
  const tc = await getTranslations("common");

  // The blog is archived for now — entries live in `content/articles.ts`
  // under `archivedArticles`. When there is nothing published, render a
  // calm placeholder instead of the featured/archive layout.
  const featured = getFeaturedArticle(locale);
  if (!featured) {
    return (
      <PageHeader
        eyebrow={t("emptyEyebrow")}
        title={t("emptyTitle")}
        intro={t("emptyIntro")}
      />
    );
  }

  const rest = getArticles(locale).filter((a) => a.slug !== featured.slug);

  return (
    <>
      {/* Hero — its own screen: the line, the intro, and a cue down to the featured piece. */}
      <PageHeader
        className="snap-section border-b border-hairline"
        eyebrow={t("heroEyebrow")}
        title={t("heroTitle")}
        intro={t("heroIntro")}
        scrollTo="featured"
        scrollLabel={tc("readOn")}
      />

      {/* 01 — In focus: the featured piece, lifted up under a light header. */}
      <section
        id="featured"
        className="snap-section flex flex-col py-16 md:py-20"
      >
        <Container>
          <SectionHeader eyebrow={t("focusEyebrow")} title={t("focusTitle")} />
          <div className="mt-10">
            <Reveal>
              <ArticleCard article={featured} variant="feature" priority />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 02 — The archive */}
      <section className="snap-section flex flex-col py-16 md:py-20">
        <Container>
          <SectionHeader
            eyebrow={t("archiveEyebrow")}
            title={t("archiveTitle")}
          />
          <div className="mt-10">
            <ArticlesExplorer articles={rest} />
          </div>
        </Container>
      </section>
    </>
  );
}
