import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeader } from "@/components/ui/section-header";
import { Timeline } from "@/components/experience/timeline";
import { CvViewer } from "@/components/experience/cv-viewer";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { getExperienceContent } from "@/content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "experience" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: {
      canonical: locale === "en" ? "/experience" : `/${locale}/experience`,
    },
  };
}

export default async function ExperiencePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("experience");
  const tc = await getTranslations("common");

  const {
    achievements,
    certifications,
    cvFile,
    education,
    experience,
    skillGroups,
  } = getExperienceContent(locale);

  return (
    <>
      {/* Hero — its own full screen: masthead + a quick look at the CV. */}
      <PageHeader
        className="snap-section border-b border-hairline"
        eyebrow={t("heroEyebrow")}
        title={t("heroTitle")}
        intro={t("heroIntro")}
        scrollTo="experience"
        scrollLabel={tc("readOn")}
      >
        <CvViewer file={cvFile} />
      </PageHeader>

      {/* 01 — Experience & internships */}
      <section
        id="experience"
        className="snap-section flex flex-col py-16 md:py-20"
      >
        <Container>
          <SectionHeader eyebrow={t("workEyebrow")} title={t("workTitle")} />
          <div className="mt-10">
            <Timeline items={experience} />
          </div>
        </Container>
      </section>

      {/* 02 — Education */}
      <section className="snap-section flex flex-col py-16 md:py-20">
        <Container>
          <SectionHeader
            eyebrow={t("educationEyebrow")}
            title={t("educationTitle")}
          />
          <div className="mt-10">
            <Timeline items={education} />
          </div>
        </Container>
      </section>

      {/* 03 — Selected achievements & certifications */}
      <section className="snap-section flex flex-col py-16 md:py-20">
        <Container>
          <SectionHeader
            eyebrow={t("achievementsEyebrow")}
            title={t("achievementsTitle")}
          />
          <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="eyebrow mb-6">{t("achievementsLabel")}</p>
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
              <p className="eyebrow mb-6">{t("certificationsLabel")}</p>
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
          <SectionHeader eyebrow={t("skillsEyebrow")} title={t("skillsTitle")} />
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
