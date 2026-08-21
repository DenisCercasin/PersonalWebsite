import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeader } from "@/components/ui/section-header";
import { Timeline } from "@/components/experience/timeline";
import { CvViewer } from "@/components/experience/cv-viewer";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import {
  achievements,
  certifications,
  cvFile,
  education,
  experience,
  skillGroups,
} from "@/content/experience";

export const metadata: Metadata = {
  title: "Experience & CV",
  description:
    "The background of Denis Cercasin — professional experience, internships, education, selected achievements, and skills.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <>
      {/* Hero — its own full screen: masthead + a quick look at the CV. */}
      <PageHeader
        className="snap-section border-b border-hairline"
        eyebrow="Experience & CV"
        title="The background, kept scannable."
        intro="Education, work, and the skills behind the projects — arranged to be read in a minute, not decoded from a dense résumé."
        scrollTo="experience"
        scrollLabel="Read on"
      >
        <CvViewer file={cvFile} />
      </PageHeader>

      {/* 01 — Experience & internships */}
      <section
        id="experience"
        className="snap-section flex flex-col py-16 md:py-20"
      >
        <Container>
          <SectionHeader
            eyebrow="01 — Experience & internships"
            title="Where I've worked."
          />
          <div className="mt-10">
            <Timeline items={experience} />
          </div>
        </Container>
      </section>

      {/* 02 — Education */}
      <section className="snap-section flex flex-col py-16 md:py-20">
        <Container>
          <SectionHeader eyebrow="02 — Education" title="Where I studied." />
          <div className="mt-10">
            <Timeline items={education} />
          </div>
        </Container>
      </section>

      {/* 03 — Selected achievements & certifications */}
      <section className="snap-section flex flex-col py-16 md:py-20">
        <Container>
          <SectionHeader
            eyebrow="03 — Selected achievements"
            title="A few things worth noting."
          />
          <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="eyebrow mb-6">Achievements</p>
              <ul className="flex flex-col">
                {achievements.map((a) => (
                  <li
                    key={a.title}
                    className="flex items-baseline justify-between gap-6 border-t border-hairline py-5"
                  >
                    <div className="max-w-md">
                      <p className="text-body font-medium text-ink">{a.title}</p>
                      <p className="mt-1 text-small text-ink-soft">{a.detail}</p>
                    </div>
                    <span className="font-mono text-[0.72rem] text-ink-muted tabular">
                      {a.year}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-6">Certifications</p>
              <ul className="flex flex-col">
                {certifications.map((c) => (
                  <li
                    key={c.name}
                    className="flex items-baseline justify-between gap-6 border-t border-hairline py-5"
                  >
                    <div className="max-w-md">
                      <p className="text-body font-medium text-ink">{c.name}</p>
                      <p className="mt-1 text-small text-ink-soft">{c.issuer}</p>
                    </div>
                    <span className="font-mono text-[0.72rem] text-ink-muted tabular">
                      {c.year}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* 04 — Skills */}
      <section className="snap-section flex flex-col py-16 md:py-20">
        <Container>
          <SectionHeader
            eyebrow="04 — Skills"
            title="The skills behind the work."
          />
          <Stagger className="mt-12 grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2">
            {skillGroups.map((group) => (
              <StaggerItem key={group.label}>
                <div className="border-t border-hairline pt-6">
                  <h3 className="eyebrow mb-4">{group.label}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-[var(--radius-full)] border border-hairline-strong px-3 py-1.5 text-small text-ink-soft"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>
    </>
  );
}
