import type { Metadata, Viewport } from "next";
import { fontVariables } from "./fonts";
import { firstLightScript, modeScript } from "@/motion/boot-scripts";
import { t } from "@/i18n/en";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: `${t.brand.full} · ${t.brand.tagline}`, template: `%s · ${t.brand.full}` },
  description:
    "AUREVYN Academy is a concept day school in Dhaka for ages 3 to 18. Explore the learning, the campus and a working admissions demo.",
  applicationName: t.brand.full,
  openGraph: { siteName: t.brand.full, type: "website", locale: "en_GB" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F4EE" },
    { media: "(prefers-color-scheme: dark)", color: "#0C1626" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={fontVariables} suppressHydrationWarning data-mode="morning">
      <head>
        <script dangerouslySetInnerHTML={{ __html: modeScript + firstLightScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
