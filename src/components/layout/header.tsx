"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Monogram, Wordmark } from "@/components/brand/logo";
import { ModeSwitch } from "./mode-switch";
import { NAV_ITEMS, isActive } from "./nav-items";
import { useFocusTrap } from "@/components/ui/use-focus-trap";
import { t } from "@/i18n/en";

export function Header({ strip }: { strip?: React.ReactNode }) {
  const pathname = usePathname();
  const [overPhoto, setOverPhoto] = useState(false);
  const [passed, setPassed] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useFocusTrap(menuRef, open, close);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
  }, [open]);

  useEffect(() => {
    const sync = () => setPassed(document.documentElement.classList.contains("hero-passed"));
    sync();
    window.addEventListener("aurevyn:header", sync);
    return () => window.removeEventListener("aurevyn:header", sync);
  }, [pathname]);

  useEffect(() => {
    const target = document.querySelector<HTMLElement>("[data-header-photo]");
    const onScroll = () => setScrolled(window.scrollY > 120);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    if (!target) {
      setOverPhoto(false);
      return () => window.removeEventListener("scroll", onScroll);
    }
    const observer = new IntersectionObserver(
      ([entry]) => setOverPhoto(!!entry && entry.isIntersecting),
      { rootMargin: "-72px 0px -100% 0px", threshold: 0 },
    );
    observer.observe(target);
    setOverPhoto(
      target.getBoundingClientRect().top < 72 && target.getBoundingClientRect().bottom > 72,
    );
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  const light = overPhoto && !open && !passed;
  const frosted = (!overPhoto || passed) && scrolled && !open;

  return (
    <>
      <header
        data-header
        data-over-photo={light ? "true" : "false"}
        className={`fixed inset-x-0 top-0 z-50 pt-[var(--safe-top)] transition-[background-color,color,box-shadow,backdrop-filter] duration-500 ${
          light ? "text-chalk" : "text-fg"
        } ${frosted ? "bg-surface/80 shadow-[0_1px_0_var(--line)] backdrop-blur-xl" : "bg-transparent"}`}
      >
        <div
          className={`grid transition-[grid-template-rows] duration-500 ${scrolled ? "grid-rows-[0fr]" : "grid-rows-[1fr]"}`}
        >
          <div className="min-h-0 overflow-hidden">{strip}</div>
        </div>
        <div className="wrap flex h-[var(--header-h)] items-center gap-6">
          <Link href="/" className="flex shrink-0 items-center gap-3 rounded-md">
            <Monogram size={34} />
            <Wordmark />
            <span className="sr-only">home</span>
          </Link>
          <nav aria-label={t.nav.primary} className="ml-auto hidden xl:block">
            <ul className="flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className="nav-link group relative inline-flex min-h-11 items-center px-3 text-[0.94rem]"
                    >
                      {item.label}
                      <span
                        aria-hidden
                        className={`absolute inset-x-3 bottom-1.5 flex items-center transition-opacity duration-300 ${active ? "opacity-100" : "opacity-0 group-hover:opacity-60"}`}
                      >
                        <span className="h-px flex-1 bg-current opacity-50" />
                        <span className="ml-0.5 size-1.5 rounded-full bg-teal" />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="ml-auto flex items-center gap-2 xl:ml-2">
            <ModeSwitch compact className="hidden sm:inline-flex" />
            <Link
              prefetch={false}
              href="/portal"
              className="hidden min-h-11 items-center px-3 text-[0.94rem] lg:inline-flex"
            >
              {t.nav.portal}
            </Link>
            <Link
              href="/admissions#start"
              className={`btn btn-primary hidden min-h-11 px-5 text-[0.92rem] md:inline-flex ${light ? "btn-light bg-chalk text-ink" : "bg-accent text-on-accent"}`}
            >
              <span className="btn-label">{t.nav.apply}</span>
            </Link>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-full border border-current/25 xl:hidden"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="sr-only">{open ? t.nav.close : t.nav.menu}</span>
              {open ? (
                <X aria-hidden className="size-5" />
              ) : (
                <Menu aria-hidden className="size-5" />
              )}
            </button>
          </div>
        </div>
      </header>
      <div
        id="site-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label={t.nav.menu}
        hidden={!open}
        data-tone="ink"
        className="mobile-menu fixed inset-0 z-40 overflow-y-auto pt-[calc(var(--header-h)+var(--safe-top))] pb-[calc(2rem+var(--safe-bottom))]"
      >
        <div aria-hidden className="contour-bg absolute inset-0 opacity-30 invert" />
        <nav aria-label={t.nav.primary} className="wrap relative">
          <ul className="mt-6 space-y-1">
            {[{ href: "/", label: "Home" }, ...NAV_ITEMS].map((item, index) => (
              <li
                key={item.href}
                className="menu-line overflow-hidden"
                style={{ animationDelay: `${index * 55}ms` }}
              >
                <Link
                  href={item.href}
                  aria-current={
                    isActive(pathname, item.href) && item.href !== "/"
                      ? "page"
                      : pathname === "/" && item.href === "/"
                        ? "page"
                        : undefined
                  }
                  className="display flex items-baseline gap-4 py-1.5 text-[clamp(2.4rem,9vw,4rem)] leading-none"
                >
                  <span className="eyebrow w-8 text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-line pt-8">
            <Link href="/admissions#start" className="btn btn-primary bg-accent text-on-accent">
              <span className="btn-label">{t.nav.apply}</span>
            </Link>
            <Link prefetch={false} href="/portal" className="btn btn-secondary">
              <span className="btn-label">{t.nav.portal}</span>
            </Link>
            <ModeSwitch className="ml-auto" />
          </div>
        </nav>
      </div>
    </>
  );
}
