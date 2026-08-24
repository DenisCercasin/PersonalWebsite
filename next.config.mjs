import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Placeholder cover art is delivered as trusted, self-authored SVG. When these
    // are swapped for real photography/screenshots, the SVG allowances can be removed.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    formats: ["image/avif", "image/webp"],
  },
  eslint: {
    // ESLint is not wired into this template; type-checking still runs on build.
    ignoreDuringBuilds: true,
  },
};

export default withNextIntl(nextConfig);
