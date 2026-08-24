import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeader } from "@/components/ui/section-header";
import { CoverImage } from "@/components/media/cover-image";
import { BeyondSlider } from "@/components/about/beyond-slider";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { getAbout, getExperienceContent } from "@/content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: { canonical: locale === "en" ? "/about" : `/${locale}/about` },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");
  const tc = await getTranslations("common");

  const { biography, credo, toolkit, values, beyond } = getAbout(locale);
  const { languages } = getExperienceContent(locale);

  return (
    <>
      {/* Hero — its own full screen: big line + the line underneath, nothing else. */}
      <PageHeader
        className="snap-section border-b border-hairline"
        eyebrow={t("heroEyebrow")}
        title={t("heroTitle")}
        intro={t("heroIntro")}
        scrollTo="who-i-am"
        scrollLabel={tc("readOn")}
      />

      {/* 01 — Who I am: bio + portrait */}
      <section
        id="who-i-am"
        className="snap-section flex flex-col py-16 md:py-20"
      >
        <Container>
          <SectionHeader eyebrow={t("whoEyebrow")} title={t("whoTitle")} />
          <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <Reveal>
                <div className="max-w-[260px] sm:max-w-[300px]">
                  <CoverImage
                    src="/images/portrait.jpg"
                    alt="Portrait of Denis Cercasin."
                    ratio="4/5"
                    sizes="(min-width: 1024px) 25vw, 60vw"
                  />
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-8">
              <div className="max-w-2xl space-y-1 text-body leading-relaxed text-ink-soft">
                {credo.map((line, i) => (
                  <Reveal as="p" key={line} delay={i * 0.04} className={`italic text-ink ${i === credo.length -1 ? "mb-8" : ""}`}>
                    {line}
                  </Reveal>
                ))}
                {biography.map((para, i) => (
                  <Reveal as="p" key={i} delay={(credo.length + i) * 0.04} className="text-pretty">
                    {para}
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 02 — Beyond the work: interactive slider */}
      <section className="snap-section flex flex-col py-16 md:py-20">
        <Container>
          <SectionHeader
            eyebrow={t("beyondEyebrow")}
            title={t("beyondTitle")}
            intro={t("beyondIntro")}
          />
          <BeyondSlider items={beyond} />
        </Container>
      </section>

      {/* 03 — What I value */}
      <section className="snap-section flex flex-col py-16 md:py-20">
        <Container>
          <SectionHeader eyebrow={t("valuesEyebrow")} title={t("valuesTitle")} />
          <Stagger className="mt-12 grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2">
            {values.map((value, i) => (
              <StaggerItem key={value.title}>
                <div className="border-t border-hairline pt-6">
                  <span className="font-mono text-[0.72rem] text-ink-muted tabular">
                    {["I", "II", "III", "IV"][i]}
                  </span>
                  <h3 className="mt-3 text-title text-ink">{value.title}</h3>
                  <p className="mt-2 max-w-md text-body text-ink-soft text-pretty">
                    {value.detail}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* 04 — Languages */}
      <section className="snap-section flex flex-col py-16 md:py-20">
        <Container>
          <SectionHeader
            eyebrow={t("languagesEyebrow")}
            title={t("languagesTitle")}
          />
          <Stagger className="mt-12 grid grid-cols-1 gap-x-16 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-3">
            {languages.map((l) => (
              <StaggerItem
                key={l.name}
                className="flex items-baseline justify-between gap-4 border-t border-hairline py-5"
              >
                <p className="font-display text-title text-ink">{l.name}</p>
                <p className="text-small text-ink-soft">{l.level}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* 05 — Toolkit */}
      <section className="snap-section flex flex-col py-16 md:py-20">
        <Container>
          <SectionHeader
            eyebrow={t("toolkitEyebrow")}
            title={t("toolkitTitle")}
            intro=" "
          />
          <Stagger className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {toolkit.map((group) => (
              <StaggerItem key={group.label}>
                <p className="eyebrow mb-4">{group.label}</p>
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
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>
    </>
  );
}
