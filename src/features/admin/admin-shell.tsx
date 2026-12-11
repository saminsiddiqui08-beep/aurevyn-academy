"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  BookOpenText,
  CalendarDays,
  FileText,
  Inbox,
  LayoutDashboard,
  Megaphone,
  Menu,
  Settings,
  Users,
  X,
} from "lucide-react";
import { Monogram } from "@/components/brand/logo";
import { DemoBadge } from "@/components/app/demo-bits";
import { Toaster } from "@/components/ui/toaster";
import { RoleGuard } from "@/features/portal/role-guard";

const NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/admissions", label: "Admissions", icon: Users },
  { href: "/admin/enquiries", label: "Enquiries", icon: Inbox },
  { href: "/admin/announcements", label: "Announcements", icon: Megaphone },
  { href: "/admin/events", label: "Events", icon: CalendarDays },
  { href: "/admin/academic", label: "Academic", icon: BookOpenText },
  { href: "/admin/content", label: "Site content", icon: FileText },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

function NavList({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return (
    <ul className="space-y-1">
      {NAV.map((item) => {
        const active =
          item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm transition-colors ${active ? "bg-chalk text-ink" : "text-chalk/80 hover:bg-chalk/10 hover:text-chalk"}`}
            >
              <item.icon aria-hidden className="size-4" /> {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  return (
    <div className="admin min-h-svh bg-chalk text-ink lg:grid lg:grid-cols-[15rem_1fr]">
      <a href="#admin-main" className="skip-link">
        Skip to content
      </a>
      <aside className="hidden bg-ink p-4 text-chalk lg:sticky lg:top-0 lg:block lg:h-svh">
        <Link
          href="/"
          className="flex items-center gap-2.5 px-2 py-2"
          aria-label="AUREVYN Academy home"
        >
          <Monogram size={28} variant="chalk" />
          <span className="text-sm font-medium tracking-[0.28em]">AUREVYN</span>
        </Link>
        <p className="mt-1 px-2 text-xs text-chalk/60">Admissions and school office</p>
        <DemoBadge className="mx-2 mt-4" />
        <nav aria-label="Admin" className="mt-6">
          <NavList pathname={pathname} />
        </nav>
        <Link
          href="/portal"
          className="absolute bottom-5 left-4 text-xs text-chalk/70 underline-offset-4 hover:underline"
        >
          Switch role
        </Link>
      </aside>
      <header className="sticky top-0 z-40 flex items-center gap-3 bg-ink px-4 py-2 pt-[calc(0.5rem+var(--safe-top))] text-chalk lg:hidden">
        <Monogram size={26} variant="chalk" />
        <span className="text-sm font-medium">Admin</span>
        <DemoBadge />
        <button
          type="button"
          className="ml-auto inline-flex size-11 items-center justify-center rounded-xl hover:bg-chalk/10"
          aria-expanded={open}
          aria-controls="admin-mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </header>
      {open && (
        <nav
          id="admin-mobile-nav"
          aria-label="Admin"
          className="app-fade sticky top-[60px] z-30 bg-ink px-4 pb-4 text-chalk lg:hidden"
        >
          <NavList pathname={pathname} onNavigate={() => setOpen(false)} />
          <Link href="/portal" className="mt-3 inline-block text-sm underline">
            Switch role
          </Link>
        </nav>
      )}
      <main
        id="admin-main"
        tabIndex={-1}
        className="min-w-0 px-4 py-6 pb-[calc(2rem+var(--safe-bottom))] outline-none sm:px-6 lg:px-10 lg:py-10"
      >
        <RoleGuard area="admin">{children}</RoleGuard>
      </main>
      <Toaster />
    </div>
  );
}

export function PageTitle({
  title,
  intro,
  action,
}: {
  title: string;
  intro?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-[1.9rem] font-semibold tracking-tight">{title}</h1>
        {intro && <p className="mt-1 max-w-2xl text-muted">{intro}</p>}
      </div>
      {action}
    </div>
  );
}
