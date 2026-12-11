import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/legal-page";
import { t } from "@/i18n/en";

const p = t.pages.terms;
export const metadata: Metadata = {
  title: p.title,
  description: p.meta,
  openGraph: { images: ["/og/terms"] },
};

export default function TermsPage() {
  return <LegalPage title={p.title} updated={p.updated} body={p.body} />;
}
