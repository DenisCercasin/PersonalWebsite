import "./globals.css";

/**
 * Global not-found — rendered only for requests that fall outside the
 * `[locale]` segment (e.g. an unknown locale prefix), so it sits outside the
 * locale layout and must supply its own <html>/<body>. Localized 404s for
 * real pages are handled by `[locale]/not-found.tsx`.
 */
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body className="min-h-dvh antialiased">
        <main
          id="main"
          className="mx-auto flex min-h-dvh max-w-2xl flex-col justify-center px-6"
        >
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-ink-muted">
            Error 404
          </p>
          <h1 className="mt-6 text-hero text-balance">Page not found.</h1>
          <p className="mt-6 text-body-lg text-ink-soft">
            The page you’re looking for doesn’t exist.{" "}
            <a href="/" className="link-underline font-medium text-ink">
              Back home
            </a>
            .
          </p>
        </main>
      </body>
    </html>
  );
}
