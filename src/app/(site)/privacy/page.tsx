import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/legal-page";
import { t } from "@/i18n/en";

const p = t.pages.privacy;
export const metadata: Metadata = {
  title: p.title,
  description: p.meta,
  openGraph: { images: ["/og/privacy"] },
};

export default function PrivacyPage() {
  return <LegalPage title={p.title} updated={p.updated} body={p.body} />;
}
