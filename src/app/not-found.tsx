import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/site-shell";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { t } from "@/i18n/en";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  const n = t.notFound;
  return (
    <SiteShell>
      <section
        data-section-tone="chalk"
        className="relative isolate flex min-h-[80svh] items-center overflow-hidden bg-surface pt-[calc(var(--header-h)+var(--safe-top))]"
      >
        <div aria-hidden className="contour-bg absolute inset-0 -z-10 opacity-80" />
        <svg
          aria-hidden
          viewBox="0 0 400 400"
          className="absolute top-1/2 right-[-10%] -z-10 hidden h-[70vh] -translate-y-1/2 text-teal opacity-40 md:block"
          fill="none"
        >
          <circle cx="200" cy="200" r="190" stroke="currentColor" strokeDasharray="2 8" />
          <circle cx="200" cy="200" r="120" stroke="currentColor" strokeDasharray="2 8" />
          <path d="M200 10 V 390 M10 200 H 390" stroke="currentColor" strokeOpacity="0.5" />
          <text x="210" y="40" className="fill-current font-mono text-[12px]">
            N
          </text>
        </svg>
        <div className="wrap py-20">
          <Eyebrow tone="teal">{n.eyebrow}</Eyebrow>
          <h1 className="display mt-6 max-w-4xl text-display-xl">{n.title}</h1>
          <p className="mt-6 max-w-xl text-lead text-muted">{n.text}</p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <ButtonLink href="/">{n.home}</ButtonLink>
            <ButtonLink href="/admissions" kind="secondary">
              {n.admissions}
            </ButtonLink>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
