import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Inter, Fraunces, JetBrains_Mono } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import "../globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { routing } from "@/i18n/routing";
import { getSite, getSocials } from "@/content";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jbmono",
  display: "swap",
});

/** Pre-render all locales at build time (static rendering). */
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

/** Map an app-internal locale to an Open Graph locale tag. */
const OG_LOCALE: Record<string, string> = {
  en: "en_GB",
  de: "de_DE",
  ru: "ru_RU",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const site = getSite(locale);

  // hreflang alternates: one canonical entry per locale. The default locale is
  // unprefixed ("/"), others are prefixed ("/de"). Adjust if localePrefix
  // changes in routing.ts.
  const languages = Object.fromEntries(
    routing.locales.map((l) => [
      l,
      l === routing.defaultLocale ? "/" : `/${l}`,
    ]),
  );

  return {
    metadataBase: new URL(site.url),
    title: {
      default: site.title,
      template: `%s — ${site.name}`,
    },
    description: site.description,
    keywords: [
      "Denis Cercasin",
      "Business Information Systems",
      "process mining",
      "SAP Signavio",
      "automation",
      "digital transformation",
      "portfolio",
    ],
    authors: [{ name: site.name, url: site.url }],
    creator: site.name,
    alternates: {
      canonical: locale === routing.defaultLocale ? "/" : `/${locale}`,
      languages,
    },
    openGraph: {
      type: "website",
      locale: OG_LOCALE[locale] ?? "en_GB",
      url: site.url,
      siteName: site.name,
      title: site.title,
      description: site.description,
      images: [
        {
          url: "/images/og-default.svg",
          width: 1200,
          height: 630,
          alt: `${site.name} — ${site.role}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: site.title,
      description: site.description,
      images: ["/images/og-default.svg"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    icons: {
      icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#f6f5f1",
  colorScheme: "light",
};

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // Enable static rendering for this request's locale.
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "a11y" });
  const site = getSite(locale);
  const socials = getSocials(locale);

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    email: `mailto:${site.email}`,
    url: site.url,
    address: { "@type": "PostalAddress", addressLocality: site.location },
    knowsAbout: [
      "Process Mining",
      "Business Process Automation",
      "SAP Signavio",
      "Data Analytics",
      "Digital Transformation",
    ],
    sameAs: [
      "https://www.linkedin.com/in/denis-cercasin",
      "https://github.com/DenisCercasin",
    ],
  };

  return (
    <html
      lang={locale}
      className={`${inter.variable} ${fraunces.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-dvh antialiased">
        <NextIntlClientProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-2.5 focus:text-small focus:font-medium focus:text-paper"
          >
            {t("skipToContent")}
          </a>
          <Header socials={socials} siteName={site.name} />
          <main id="main">{children}</main>
          <Footer site={site} socials={socials} />
        </NextIntlClientProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
