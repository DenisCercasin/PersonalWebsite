"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Eye, ExternalLink, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

interface CvViewerProps {
  /** Path to the CV PDF, e.g. "/denis-cercasin-cv.pdf". */
  file: string;
}

/**
 * A "View CV" button that opens the PDF in an on-page overlay — a quick look
 * without committing to a download — with a download link kept one click away
 * inside the viewer.
 */
export function CvViewer({ file }: CvViewerProps) {
  const t = useTranslations("cv");
  const [open, setOpen] = useState(false);
  const reduced = usePrefersReducedMotion();

  // Lock body scroll and wire up Escape-to-close while the overlay is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const duration = reduced ? 0 : 0.4;

  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        <Eye className="size-4" aria-hidden="true" />
        {t("view")}
      </Button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-ink/45 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.25 }}
            onClick={() => setOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={t("previewLabel")}
          >
            <motion.div
              className="mx-auto flex h-full w-full max-w-4xl flex-col px-4 py-6 md:py-10"
              initial={{ opacity: 0, y: reduced ? 0 : 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduced ? 0 : 16 }}
              transition={{ duration, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Toolbar */}
              <div className="mb-4 flex items-center justify-between gap-4">
                <p className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-paper/80">
                  {t("title")}
                </p>
                <div className="flex items-center gap-2">
                  <a
                    href={file}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex h-9 items-center gap-2 rounded-[var(--radius-full)] border border-paper/30 px-4 text-small font-medium text-paper transition-colors hover:border-paper hover:bg-paper/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
                  >
                    <ExternalLink className="size-4" aria-hidden="true" />
                    <span className="hidden sm:inline">{t("openInNewTab")}</span>
                  </a>
                  <a
                    href={file}
                    download
                    className="inline-flex h-9 items-center gap-2 rounded-[var(--radius-full)] bg-paper px-4 text-small font-medium text-ink transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
                  >
                    <Download className="size-4" aria-hidden="true" />
                    {t("download")}
                  </a>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label={t("close")}
                    className="flex size-9 items-center justify-center rounded-[var(--radius-full)] border border-paper/30 text-paper transition-colors hover:border-paper hover:bg-paper/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
                  >
                    <X className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Document */}
              <div className="min-h-0 flex-1 overflow-hidden rounded-[var(--radius-lg)] border border-paper/20 bg-paper shadow-2xl">
                <iframe
                  src={`${file}#view=FitH&toolbar=1&navpanes=0`}
                  title={t("documentTitle")}
                  className="h-full w-full"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
