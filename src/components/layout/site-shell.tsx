import { ViewTransition } from "react";
import { Header } from "./header";
import { Footer } from "./footer";
import { AnnouncementStrip } from "./announcement-strip";
import { Toaster } from "@/components/ui/toaster";
import { SiteMotion } from "@/motion/site-motion";
import { siteContent } from "@/data/seed/school";
import { t } from "@/i18n/en";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div data-surface="site" className="relative min-h-svh">
      <a href="#main" className="skip-link">
        {t.nav.skip}
      </a>
      <Header strip={<AnnouncementStrip fallback={siteContent} />} />
      <ViewTransition name="page" default="page-swap">
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
      </ViewTransition>
      <Footer />
      <Toaster />
      <SiteMotion />
    </div>
  );
}
