import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Article } from "@/content/types";
import { Tag } from "@/components/ui/tag";
import { formatMonthYear, readingTimeFromWords } from "@/lib/utils";

interface ArticleCardProps {
  article: Article;
  variant?: "feature" | "row" | "compact";
  priority?: boolean;
}

export function ArticleCard({
  article,
  variant = "compact",
  priority = false,
}: ArticleCardProps) {
  const t = useTranslations("common");
  const tCat = useTranslations("categories");
  const href = `/writing/${article.slug}`;
  const meta = (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.7rem] uppercase tracking-[0.06em] text-ink-muted">
      <span>{formatMonthYear(article.date)}</span>
      <span aria-hidden="true">&middot;</span>
      <span>{readingTimeFromWords(article.words)}</span>
    </div>
  );

  if (variant === "feature") {
    return (
      <Link
        href={href}
        className="group block rounded-[var(--radius-lg)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <article className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div
            className="cover-frame relative overflow-hidden rounded-[var(--radius-lg)] lg:order-2"
            style={{ aspectRatio: article.cover.ratio ?? "16/9" }}
          >
            <Image
              src={article.cover.src}
              alt={article.cover.alt}
              fill
              sizes="(min-width: 1024px) 48vw, 100vw"
              priority={priority}
              className="object-cover transition-transform duration-[var(--animate-duration-slower)] ease-[var(--ease-out-quart)] group-hover:scale-[1.03]"
            />
          </div>
          <div className="lg:order-1">
            <div className="mb-4 flex items-center gap-3">
              <Tag>{tCat(article.category)}</Tag>
              <span className="eyebrow">{t("featured")}</span>
            </div>
            <h3 className="text-display-2 text-ink text-balance">{article.title}</h3>
            <p className="mt-4 max-w-md text-body-lg text-ink-soft text-pretty">
              {article.excerpt}
            </p>
            <div className="mt-6">{meta}</div>
          </div>
        </article>
      </Link>
    );
  }

  if (variant === "row") {
    return (
      <Link
        href={href}
        className="group grid grid-cols-1 gap-3 border-t border-hairline py-8 max-sm:border-t-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent md:grid-cols-12 md:gap-8"
      >
        <div className="md:col-span-3">{meta}</div>
        <div className="md:col-span-7">
          <h3 className="text-title text-ink transition-colors group-hover:text-accent">
            {article.title}
          </h3>
          <p className="mt-2 max-w-xl text-small text-ink-soft">{article.excerpt}</p>
        </div>
        <div className="md:col-span-2 md:text-right">
          <Tag>{tCat(article.category)}</Tag>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className="group flex h-full flex-col rounded-[var(--radius-lg)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <article className="flex h-full flex-col">
        <div
          className="cover-frame relative mb-5 overflow-hidden rounded-[var(--radius-md)]"
          style={{ aspectRatio: article.cover.ratio ?? "16/9" }}
        >
          <Image
            src={article.cover.src}
            alt={article.cover.alt}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
            className="object-cover transition-transform duration-[var(--animate-duration-slow)] ease-[var(--ease-out-quart)] group-hover:scale-[1.03]"
          />
        </div>
        <div className="mb-3">
          <Tag>{tCat(article.category)}</Tag>
        </div>
        <h3 className="text-title text-ink transition-colors group-hover:text-accent">
          {article.title}
        </h3>
        <p className="mt-2 flex-1 text-small text-ink-soft">{article.excerpt}</p>
        <div className="mt-5">{meta}</div>
      </article>
    </Link>
  );
}
