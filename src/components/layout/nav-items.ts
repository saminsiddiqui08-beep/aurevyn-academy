import { t } from "@/i18n/en";

export const NAV_ITEMS = [
  { href: "/about", label: t.nav.about },
  { href: "/learning", label: t.nav.learning },
  { href: "/student-life", label: t.nav.life },
  { href: "/admissions", label: t.nav.admissions },
  { href: "/news", label: t.nav.news },
  { href: "/contact", label: t.nav.contact },
];

export function isActive(pathname: string, href: string) {
  if (href === "/news") return pathname.startsWith("/news") || pathname.startsWith("/events");
  if (href === "/learning") return pathname.startsWith("/learning");
  if (href === "/student-life")
    return pathname.startsWith("/student-life") || pathname.startsWith("/campus");
  return pathname === href || pathname.startsWith(`${href}/`);
}
