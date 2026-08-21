import Image from "next/image";
import type { ArticleBlock } from "@/content/types";

interface ArticleBodyProps {
  blocks: ArticleBlock[];
}

/** Renders a typed article body into readable editorial prose. */
export function ArticleBody({ blocks }: ArticleBodyProps) {
  return (
    <div className="prose">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "paragraph":
            return <p key={i}>{block.text}</p>;

          case "heading":
            return <h2 key={i}>{block.text}</h2>;

          case "subheading":
            return <h3 key={i}>{block.text}</h3>;

          case "quote":
            return (
              <blockquote key={i}>
                <p className="not-italic-cite">{block.text}</p>
                {block.cite && (
                  <cite className="mt-3 block font-sans text-small not-italic text-ink-muted">
                    — {block.cite}
                  </cite>
                )}
              </blockquote>
            );

          case "list":
            return block.ordered ? (
              <ol key={i}>
                {block.items.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ol>
            ) : (
              <ul key={i}>
                {block.items.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            );

          case "code":
            return (
              <pre key={i} aria-label={`${block.language} code sample`}>
                <code>{block.code}</code>
              </pre>
            );

          case "image":
            return (
              <figure key={i}>
                <div
                  className="cover-frame relative overflow-hidden rounded-[var(--radius-lg)]"
                  style={{ aspectRatio: block.ratio ?? "16/9" }}
                >
                  <Image
                    src={block.src}
                    alt={block.alt}
                    fill
                    sizes="(min-width: 768px) 44rem, 100vw"
                    className="object-cover"
                  />
                </div>
                {block.caption && <figcaption>{block.caption}</figcaption>}
              </figure>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
