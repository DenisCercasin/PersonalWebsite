import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeader } from "@/components/ui/section-header";
import { ArticleCard } from "@/components/cards/article-card";
import { ArticlesExplorer } from "@/components/cards/articles-explorer";
import { Reveal } from "@/components/motion/reveal";
import { articles, featuredArticle } from "@/content/articles";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "A personal archive of essays and notes by Denis Cercasin on AI products, software engineering, product thinking, and design.",
  alternates: { canonical: "/writing" },
};

export default function WritingPage() {
  // The blog is archived for now — entries live in `content/articles.ts`
  // under `archivedArticles`. When there is nothing published, render a
  // calm placeholder instead of the featured/archive layout.
  const featured = featuredArticle;
  if (!featured) {
    return (
      <PageHeader
        eyebrow="Writing"
        title="Nothing published yet."
        intro="Occasional notes from things I am building, learning, or curious about.
        A few pieces are in the works — check back soon."
      />
    );
  }

  const rest = articles.filter((a) => a.slug !== featured.slug);

  return (
    <>
      {/* Hero — its own screen: the line, the intro, and a cue down to the featured piece. */}
      <PageHeader
        className="snap-section border-b border-hairline"
        eyebrow="Writing"
        title="A working archive, not a news feed."
        intro="Occasional notes from things I am building, learning, or curious about.
        Written to think, not to publish on a schedule."
        scrollTo="featured"
        scrollLabel="Read on"
      />

      {/* 01 — In focus: the featured piece, lifted up under a light header. */}
      <section
        id="featured"
        className="snap-section flex flex-col py-16 md:py-20"
      >
        <Container>
          <SectionHeader
            eyebrow="01 — In focus"
            title="The one I'd hand you first."
          />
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
            eyebrow="02 — The archive"
            title="Everything else, by date."
          />
          <div className="mt-10">
            <ArticlesExplorer articles={rest} />
          </div>
        </Container>
      </section>
    </>
  );
}
