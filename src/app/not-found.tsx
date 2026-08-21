import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { primaryNav } from "@/content/site";

export default function NotFound() {
  return (
    <Container className="flex min-h-[70vh] flex-col justify-center py-24">
      <p className="eyebrow mb-6 flex items-center gap-2.5">
        <span className="inline-block h-px w-8 bg-accent" aria-hidden="true" />
        Error 404
      </p>
      <h1 className="max-w-3xl text-hero text-balance">
        This page wandered off the grid.
      </h1>
      <p className="mt-6 max-w-md text-body-lg text-ink-soft">
        The link may be old, or the page may have moved. Here&rsquo;s the way back.
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-4">
        <Button href="/" withArrow>
          Back home
        </Button>
        <nav aria-label="Suggested pages" className="flex flex-wrap gap-x-5 gap-y-2">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="link-underline text-small text-ink-soft hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </Container>
  );
}
