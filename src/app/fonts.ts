import localFont from "next/font/local";

export const instrumentSerif = localFont({
  src: [
    { path: "../fonts/instrument-serif.woff2", weight: "400", style: "normal" },
    { path: "../fonts/instrument-serif-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-instrument",
  display: "swap",
  preload: true,
  adjustFontFallback: "Times New Roman",
  fallback: ["Georgia", "serif"],
});

export const geist = localFont({
  src: "../fonts/geist-sans.woff2",
  weight: "100 900",
  variable: "--font-geist",
  display: "swap",
  preload: true,
  adjustFontFallback: "Arial",
});

export const geistMono = localFont({
  src: "../fonts/geist-mono.woff2",
  weight: "100 900",
  variable: "--font-geist-mono",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  fallback: ["ui-monospace", "Menlo", "monospace"],
});

export const hindSiliguri = localFont({
  src: "../fonts/hind-siliguri-subset.woff2",
  weight: "500",
  variable: "--font-hind",
  display: "swap",
  preload: false,
});

export const fontVariables = [instrumentSerif, geist, geistMono, hindSiliguri]
  .map((font) => font.variable)
  .join(" ");
