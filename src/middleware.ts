import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Run on every path except Next internals, the API, and files with an
  // extension (static assets). This lets the middleware negotiate the locale
  // and rewrite/redirect for prefixed routes.
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
