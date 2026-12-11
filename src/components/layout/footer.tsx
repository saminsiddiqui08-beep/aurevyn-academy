import Link from "next/link";
import { Monogram } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { NAV_ITEMS } from "./nav-items";
import { FooterWordmark } from "./footer-wordmark";
import { t } from "@/i18n/en";

export function Footer() {
  const f = t.footer;
  return (
    <footer
      data-tone="ink"
      data-section-tone="ink"
      className="relative isolate overflow-hidden pt-24"
    >
      <div aria-hidden className="ink-wash-frame">
        <div className="ink-wash" data-pause-offscreen />
      </div>
      <div className="wrap relative">
        <div className="grid-12 gap-y-12">
          <div className="col-span-12 lg:col-span-5">
            <Eyebrow tone="teal">{t.brand.coordinates}</Eyebrow>
            <h2 className="display mt-5 text-display-md">{f.visit}</h2>
            <p className="mt-4 max-w-md text-muted">{f.visitText}</p>
            <div className="mt-8">
              <ButtonLink href="/contact#visit">{f.book}</ButtonLink>
            </div>
          </div>
          <nav
            aria-label="Footer"
            className="col-span-12 grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7"
          >
            <div>
              <h3 className="eyebrow text-muted">{f.explore}</h3>
              <ul className="mt-4 space-y-2.5">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link className="footer-link" href={item.href}>
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link className="footer-link" href="/campus">
                    Campus
                  </Link>
                </li>
                <li>
                  <Link className="footer-link" href="/events">
                    Events
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="eyebrow text-muted">{f.admissions}</h3>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <Link className="footer-link" href="/admissions#stages">
                    {f.stages}
                  </Link>
                </li>
                <li>
                  <Link className="footer-link" href="/admissions#fees">
                    {f.fees}
                  </Link>
                </li>
                <li>
                  <Link className="footer-link" href="/admissions/apply">
                    {f.apply}
                  </Link>
                </li>
                <li>
                  <Link className="footer-link" href="/admissions/status">
                    {f.status}
                  </Link>
                </li>
                <li>
                  <Link prefetch={false} className="footer-link" href="/portal">
                    {t.nav.portal}
                  </Link>
                </li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h3 className="eyebrow text-muted">{f.contact}</h3>
              <address className="mt-4 space-y-2.5 not-italic">
                <p>{f.address}</p>
                <p>
                  <a className="footer-link" href={`mailto:${f.email}`}>
                    {f.email}
                  </a>
                </p>
                <p>
                  <a className="footer-link tabular" href="tel:+88020000000">
                    {f.phone}
                  </a>
                </p>
                <p className="text-sm text-muted">{f.hours}</p>
              </address>
            </div>
          </nav>
        </div>
        <div className="mt-16 flex flex-col gap-4 border-t border-line pt-6 text-sm text-muted md:flex-row md:items-center">
          <Monogram size={28} />
          <p className="max-w-2xl">{t.brand.disclosure}</p>
          <ul className="flex gap-5 md:ml-auto">
            <li>
              <Link className="footer-link" href="/privacy">
                {f.privacy}
              </Link>
            </li>
            <li>
              <Link className="footer-link" href="/terms">
                {f.terms}
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <FooterWordmark />
    </footer>
  );
}
