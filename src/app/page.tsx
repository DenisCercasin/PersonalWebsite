import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";
import { CoverImage } from "@/components/media/cover-image";
import { ProjectCard } from "@/components/cards/project-card";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { CvViewer } from "@/components/experience/cv-viewer";
import { featuredProjects } from "@/content/projects";
import { cvFile } from "@/content/experience";
import { site } from "@/content/site";

/**
 * The landing page is a "front door", not a mirror of every sub-page.
 * It reads as a set of full-height panels that snap gently from one to the
 * next (see .snap-section in globals.css):
 *   1. Hero — a warm hello, the essentials, and an availability banner.
 *   2. One proof point — a single featured project, not the full list.
 *   3. Wayfinding — clear doors to depth, so visitors self-select.
 */

const doors = [
  {
    label: "About",
    href: "/about",
    line: "Who I am, how I think about building things, and what I care about.",
  },
  {
    label: "Experience",
    href: "/experience",
    line: "Roles, studies, certifications, and skills that shaped how I approach problems.",
  },
  // Blog archived for now — restore this door when articles go live again.
  // {
  //   label: "Blog",
  //   href: "/writing",
  //   line: "Occasional notes from things I’m building, learning, or curious about.",
  // },
];

/** A simple, static availability strip — a plain hairline banner, no motion. */
function AvailabilityBanner() {
  return (
    <div className="flex items-center gap-2.5 rounded-[var(--radius-md)] border border-hairline-strong px-4 py-3 sm:gap-3 sm:px-5 sm:py-3.5">
      <span className="size-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
      <span className="whitespace-nowrap text-[0.78rem] font-medium text-ink sm:whitespace-normal sm:text-body">
        {site.availability}
      </span>
    </div>
  );
}

export default function HomePage() {
  const leadProject = featuredProjects[0];

  return (
    <>
      {/* ---------------------------------------------------------------- Hero */}
      <section className="snap-section flex flex-col justify-center border-b border-hairline py-12 md:py-16">
        <Container className="w-full">
          <Reveal>
            <AvailabilityBanner />
          </Reveal>

          <div className="mt-8 grid grid-cols-1 items-center gap-8 md:mt-10 md:gap-10 lg:grid-cols-12 lg:gap-16">
            {/* On mobile the words fill the first screen so the portrait stays
                below the fold — the hero reads as a clean, deliberate opening. */}
            <div className="flex min-h-[calc(100svh-13rem)] flex-col justify-center lg:col-span-7 lg:block lg:min-h-0">
              <Reveal delay={0.06}>
                <h1 className="text-display-1 text-balance">
                  Welcome, <br />my name is Denis. Nice to meet&nbsp;you.
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-6 max-w-xl text-body-lg text-ink-soft text-pretty">
                  Tech, business, sport. I build software, explore ideas, and turn interesting problems into working things. <br />Somewhere in the world, currently in Singapore.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Button href="/projects" withArrow>
                    See my work
                  </Button>
                  <CvViewer file={cvFile} />
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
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
              eyebrow="01 — A recent piece"
              title="From idea to working product."
              action={{ label: "All projects", href: "/projects" }}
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
            eyebrow="02 — Where to go next"
            title="Pick the door that fits what you came for."
          />
        </Container>
        <Container className="mt-12">
          <Stagger className="grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-lg)] border border-hairline bg-hairline md:grid-cols-3">
            {doors.map((door) => (
              <StaggerItem key={door.href}>
                <Link
                  href={door.href}
                  className="group flex h-full flex-col justify-between gap-10 bg-paper p-6 transition-colors hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent md:p-8"
                >
                  <span className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-ink-muted">
                    {door.label}
                  </span>
                  <span>
                    <span className="flex items-center gap-2 font-display text-title text-ink">
                      {door.label}
                      <ArrowUpRight
                        className="size-4 text-ink-muted transition-transform duration-[var(--animate-duration-base)] ease-[var(--ease-out-quart)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="mt-2 block text-small text-ink-soft">
                      {door.line}
                    </span>
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>
    </>
  );
}
