import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/ui/page-header";
import { ProjectsExplorer } from "@/components/cards/projects-explorer";
import { caseStudies } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected projects by Denis Cercasin across software engineering, artificial intelligence, product, design, and business.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Things I’ve built, designed, and worked on."
        intro="Software, product, data, university projects, and a few things that don’t fit neatly into one box."
        scrollTo="work"
        scrollLabel="Browse projects"
      />

      <Container id="work" className="pt-[var(--spacing-section-sm)]">
        <ProjectsExplorer projects={caseStudies} />
      </Container>
    </>
  );
}
