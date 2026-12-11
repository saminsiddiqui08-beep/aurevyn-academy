"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { Repeat } from "lucide-react";
import { Monogram } from "@/components/brand/logo";
import { DemoBadge, ResetDemoButton } from "@/components/app/demo-bits";
import { Toaster } from "@/components/ui/toaster";
import { useSession } from "@/stores/session";

const ROLE_NAMES = {
  parent: "Parent · Nusrat Rahman",
  student: "Student · Ayaan Rahman",
  staff: "Teacher · Farhan Chowdhury",
  admin: "Administrator",
} as const;

export function PortalShell({ children }: { children: React.ReactNode }) {
  const role = useSession((s) => s.role);
  const load = useSession((s) => s.load);
  const pathname = usePathname();
  useEffect(() => load(), [load]);
  const inArea = pathname !== "/portal";

  return (
    <div className="portal min-h-svh bg-chalk text-ink">
      <a href="#portal-main" className="skip-link">
        Skip to content
      </a>
      <header className="sticky top-0 z-40 bg-ink pt-[var(--safe-top)] text-chalk">
        <div className="mx-auto flex min-h-16 max-w-7xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-md"
            aria-label="AUREVYN Academy home"
          >
            <Monogram size={30} variant="chalk" />
            <span className="text-sm font-medium tracking-[0.28em]">AUREVYN</span>
          </Link>
          <span className="hidden text-sm text-chalk/60 sm:inline">Portal</span>
          <DemoBadge />
          <div className="ml-auto flex items-center gap-2">
            {role && inArea && (
              <span
                className="hidden rounded-full border border-chalk/25 px-3 py-1 text-xs md:inline"
                data-testid="role-badge"
              >
                {ROLE_NAMES[role]}
              </span>
            )}
            {inArea && (
              <Link
                href="/portal"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-xl px-3 text-sm hover:bg-chalk/10"
                data-testid="switch-role"
              >
                <Repeat aria-hidden className="size-4" /> Switch role
              </Link>
            )}
          </div>
        </div>
      </header>
      <main id="portal-main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <footer className="mx-auto max-w-7xl px-4 pt-6 pb-[calc(6rem+var(--safe-bottom))] text-xs text-muted sm:px-6 md:pb-10">
        <div className="flex flex-wrap items-center gap-4 border-t border-line pt-5">
          <p className="max-w-2xl">
            Demo access only. Every person and record here is fictional, and the data lives in this
            browser.
          </p>
          <ResetDemoButton className="app-btn app-btn-quiet ml-auto" />
        </div>
      </footer>
      <Toaster />
    </div>
  );
}
