import Image from "next/image";
import { cn } from "@/lib/utils";

interface CoverImageProps {
  src: string;
  alt: string;
  /** CSS aspect-ratio string, e.g. "16/10". */
  ratio?: string;
  className?: string;
  imageClassName?: string;
  /** Passed to next/image `sizes` for responsive selection. */
  sizes?: string;
  /** Prioritise loading (use for above-the-fold hero imagery only). */
  priority?: boolean;
  rounded?: boolean;
}

/**
 * Responsive cover image on a paper-sunken frame. Uses next/image with `fill`
 * so art direction stays a matter of aspect ratio and `object-cover`.
 */
export function CoverImage({
  src,
  alt,
  ratio = "16/10",
  className,
  imageClassName,
  sizes = "(min-width: 1024px) 45vw, 100vw",
  priority = false,
  rounded = true,
}: CoverImageProps) {
  return (
    <div
      className={cn(
        "cover-frame relative w-full",
        rounded && "rounded-[var(--radius-lg)]",
        className,
      )}
      style={{ aspectRatio: ratio }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn("object-cover", imageClassName)}
      />
    </div>
  );
}
