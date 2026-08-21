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
        title="Projects across software, AI, product, and design."
        intro="A selection of things I've designed, built, or analysed — from AI-shaped products to university software and business cases. Filter by discipline, or read a full case study."
        scrollTo="work"
        scrollLabel="Browse projects"
      />

      <Container id="work" className="pt-[var(--spacing-section-sm)]">
        <ProjectsExplorer projects={caseStudies} />
      </Container>
    </>
  );
}
