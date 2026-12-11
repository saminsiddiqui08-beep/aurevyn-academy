"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useData } from "@/data/use-data";
import type { SiteContent } from "@/domain/schemas";
import { t } from "@/i18n/en";

const KEY = "aurevyn-strip-dismissed";

export function AnnouncementStrip({ fallback }: { fallback: SiteContent }) {
  const { data } = useData((r) => r.content.site(), ["site"], [], { lazy: true });
  const site = data ?? fallback;
  const [dismissed, setDismissed] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    try {
      setDismissed(sessionStorage.getItem(KEY) === site.stripText);
    } catch {}
  }, [site.stripText]);

  if (!site.stripEnabled || dismissed || !site.stripText) return null;

  function dismiss() {
    setLeaving(true);
    try {
      sessionStorage.setItem(KEY, site.stripText);
    } catch {}
    setTimeout(() => setDismissed(true), 420);
  }

  return (
    <div
      data-strip
      className={`announcement-strip relative grid overflow-hidden bg-ink text-chalk transition-[grid-template-rows,opacity] duration-[420ms] ${leaving ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr]"}`}
    >
      <div className="min-h-0">
        <div className="wrap flex min-h-11 items-center gap-3 py-2 text-sm">
          <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-marigold" />
          <p className="min-w-0 flex-1">
            <Link
              href={site.stripLink || "/admissions"}
              className="underline decoration-chalk/40 underline-offset-4 hover:decoration-chalk"
            >
              {site.stripText}
            </Link>
          </p>
          <button
            type="button"
            onClick={dismiss}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full hover:bg-chalk/10"
          >
            <X aria-hidden className="size-4" />
            <span className="sr-only">{t.strip.dismiss}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
