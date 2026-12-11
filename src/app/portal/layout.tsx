import type { Metadata } from "next";
import { PortalShell } from "@/features/portal/portal-shell";

export const metadata: Metadata = {
  title: { default: "Portal", template: "%s · AUREVYN Portal" },
  description: "Demo portal for parents, students and teachers at AUREVYN Academy (concept).",
  robots: { index: false },
  openGraph: { images: ["/og/portal"] },
};

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return <PortalShell>{children}</PortalShell>;
}
