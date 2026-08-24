import { ArrowUpRight } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";
import { CoverImage } from "@/components/media/cover-image";
import { ProjectCard } from "@/components/cards/project-card";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { CvViewer } from "@/components/experience/cv-viewer";
import { getFeaturedProjects, getSite, getExperienceContent } from "@/content";

/**
 * The landing page is a "front door", not a mirror of every sub-page.
 * It reads as a set of full-height panels that snap gently from one to the
 * next (see .snap-section in globals.css):
 *   1. Hero — a warm hello, the essentials, and an availability banner.
 *   2. One proof point — a single featured project, not the full list.
 *   3. Wayfinding — clear doors to depth, so visitors self-select.
 */

const doors: {
  key: "about" | "experience" | "blog";
  href: string;
  disabled?: boolean;
}[] = [
  { key: "about", href: "/about" },
  { key: "experience", href: "/experience" },
  // Blog is archived for now — shown but disabled until articles go live again.
  { key: "blog", href: "/writing", disabled: true },
];

/** A simple, static availability strip — a plain hairline banner, no motion. */
function AvailabilityBanner({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-2.5 rounded-[var(--radius-md)] border border-hairline-strong px-4 py-3 sm:gap-3 sm:px-5 sm:py-3.5">
      <span className="size-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
      <span className="text-[0.78rem] font-medium text-ink sm:text-body">
        {text}
      </span>
    </div>
  );
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const tc = await getTranslations("common");

  const leadProject = getFeaturedProjects(locale)[0];
  const site = getSite(locale);
  const { cvFile } = getExperienceContent(locale);

  return (
    <>
      {/* ---------------------------------------------------------------- Hero */}
      <section className="snap-section flex flex-col justify-center border-b border-hairline py-12 md:py-16">
        <Container className="w-full">
          <Reveal>
            <AvailabilityBanner text={site.availability} />
          </Reveal>

          <div className="mt-8 grid grid-cols-1 items-center gap-8 md:mt-10 md:gap-10 lg:grid-cols-12 lg:gap-16">
            {/* On mobile the portrait leads (order-1) so the hero opens with a
                face; on lg the words take the left column again (order-1). */}
            <div className="order-2 flex flex-col justify-center lg:order-1 lg:col-span-7 lg:block">
              <Reveal delay={0.06}>
                <h1 className="text-display-1 text-balance">
                  {t.rich("heroTitle", { br: () => <br /> })}
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-6 max-w-xl text-body-lg text-ink-soft text-pretty">
                  {t.rich("heroLead", { br: () => <br /> })}
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Button href="/projects" withArrow>
                    {t("ctaSeeWork")}
                  </Button>
                  <CvViewer file={cvFile} />
                </div>
              </Reveal>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-5">
              <Reveal delay={0.1}>
                <div className="relative mx-auto max-w-[220px] sm:max-w-[280px] lg:mx-0 lg:max-w-none">
                  <CoverImage
                    src="/images/portrait.jpg"
                    alt="Portrait of Denis Cercasin."
                    ratio="4/5"
                    priority
                    sizes="(min-width: 1024px) 40vw, 220px"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------- One proof point */}
      {leadProject && (
        <section className="snap-section flex flex-col justify-center py-16 md:py-20">
          <Container>
            <SectionHeader
              eyebrow={t("proofEyebrow")}
              title={t("proofTitle")}
              action={{ label: tc("allProjects"), href: "/projects" }}
            />
          </Container>
          <Container className="mt-12">
            <Reveal>
              <ProjectCard project={leadProject} index={1} priority />
            </Reveal>
          </Container>
        </section>
      )}

      {/* ------------------------------------------------------- Wayfinding */}
      <section className="snap-section flex flex-col justify-center py-16 md:py-20">
        <Container>
          <SectionHeader
            eyebrow={t("wayfindingEyebrow")}
            title={t("wayfindingTitle")}
          />
        </Container>
        <Container className="mt-12">
          <Stagger className="grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-lg)] border border-hairline bg-hairline md:grid-cols-3">
            {doors.map((door) => {
              const label = t(`doors.${door.key}.label`);
              const line = t(`doors.${door.key}.line`);
              if (door.disabled) {
                return (
                  <StaggerItem key={door.href}>
                    <div
                      aria-disabled="true"
                      className="flex h-full cursor-not-allowed flex-col justify-between gap-10 bg-paper p-6 opacity-60 md:p-8"
                    >
                      <span className="flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-ink-muted">
                        {label}
                        <span className="rounded-full border border-hairline-strong px-2 py-0.5 text-[0.6rem] tracking-[0.08em] text-ink-muted">
                          {tc("inProgress")}
                        </span>
                      </span>
                      <span>
                        <span className="flex items-center gap-2 font-display text-title text-ink-soft">
                          {label}
                        </span>
                        <span className="mt-2 block text-small text-ink-muted">
                          {line}
                        </span>
                      </span>
                    </div>
                  </StaggerItem>
                );
              }

              return (
                <StaggerItem key={door.href}>
                  <Link
                    href={door.href}
                    className="group flex h-full flex-col justify-between gap-10 bg-paper p-6 transition-colors hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent md:p-8"
                  >
                    <span className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-ink-muted">
                      {label}
                    </span>
                    <span>
                      <span className="flex items-center gap-2 font-display text-title text-ink">
                        {label}
                        <ArrowUpRight
                          className="size-4 text-ink-muted transition-transform duration-[var(--animate-duration-base)] ease-[var(--ease-out-quart)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="mt-2 block text-small text-ink-soft">
                        {line}
                      </span>
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}
          </Stagger>
        </Container>
      </section>
    </>
  );
}
