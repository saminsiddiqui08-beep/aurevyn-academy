import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-static";

const CARDS: Record<string, { eyebrow: string; title: string; italic: string }> = {
  about: { eyebrow: "ABOUT", title: "A school built around", italic: "good questions" },
  learning: { eyebrow: "LEARNING", title: "Strong foundations,", italic: "open questions" },
  "student-life": {
    eyebrow: "SCHOOL LIFE",
    title: "The parts of school",
    italic: "people remember",
  },
  campus: { eyebrow: "CAMPUS", title: "A field guide to", italic: "the campus" },
  contact: { eyebrow: "CONTACT", title: "Say hello,", italic: "or come by" },
  news: { eyebrow: "NEWS AND STORIES", title: "Notes from", italic: "the courtyard" },
  events: { eyebrow: "EVENTS", title: "What's", italic: "coming up" },
  privacy: { eyebrow: "PRIVACY", title: "Your data stays", italic: "in your browser" },
  terms: { eyebrow: "TERMS", title: "A concept,", italic: "clearly labelled" },
  portal: { eyebrow: "DEMO PORTAL", title: "Parents, students", italic: "and staff" },
};

export function generateStaticParams() {
  return Object.keys(CARDS).map((slug) => ({ slug }));
}

async function font(file: string) {
  return readFile(path.join(process.cwd(), "node_modules", file));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const card = CARDS[slug] ?? CARDS.about!;
  const [serif, serifItalic, sans] = await Promise.all([
    font("@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff"),
    font("@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff"),
    font("geist/dist/fonts/geist-sans/Geist-Medium.ttf"),
  ]);
  const contours = Array.from(
    { length: 9 },
    (_, i) =>
      `M -40 ${120 + i * 52} C 300 ${40 + i * 60}, 700 ${260 + i * 30}, 1260 ${110 + i * 55}`,
  );

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#0C1626",
        color: "#F3EEE4",
        padding: "64px 72px",
        position: "relative",
      }}
    >
      <svg
        width="1200"
        height="630"
        viewBox="0 0 1200 630"
        style={{ position: "absolute", top: 0, left: 0 }}
      >
        {contours.map((d) => (
          <path key={d} d={d} fill="none" stroke="#4FC2B7" strokeOpacity="0.18" strokeWidth="1.5" />
        ))}
      </svg>
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <svg width="56" height="56" viewBox="0 0 48 48" fill="none">
          <path
            d="M9.5 43 C14 31 18.5 19.5 24 8.5"
            stroke="#F3EEE4"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M38.5 43 C34 31 29.5 19.5 24 8.5"
            stroke="#F3EEE4"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path d="M2.5 30.5 H45.5" stroke="#8EA2FF" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="24" cy="8.5" r="3" fill="#4FC2B7" />
        </svg>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontFamily: "Geist",
            letterSpacing: 8,
            fontSize: 22,
          }}
        >
          <span>AUREVYN</span>
          <span style={{ fontSize: 11, letterSpacing: 9, opacity: 0.7, marginTop: 4 }}>
            ACADEMY
          </span>
        </div>
        <span
          style={{
            marginLeft: "auto",
            fontFamily: "Geist",
            fontSize: 18,
            letterSpacing: 4,
            opacity: 0.7,
          }}
        >
          {card.eyebrow}
        </span>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontFamily: "Instrument Serif",
          fontSize: 104,
          lineHeight: 0.95,
        }}
      >
        <span>{card.title}</span>
        <span style={{ fontStyle: "italic", color: "#F0B252" }}>{card.italic}</span>
      </div>
      <div
        style={{
          display: "flex",
          fontFamily: "Geist",
          fontSize: 18,
          letterSpacing: 3,
          opacity: 0.7,
        }}
      >
        <span>DHAKA · 23.81° N 90.41° E · A CONCEPT SCHOOL BY DELTAX TECHNOLOGIES</span>
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Instrument Serif", data: serif, style: "normal", weight: 400 },
        { name: "Instrument Serif", data: serifItalic, style: "italic", weight: 400 },
        { name: "Geist", data: sans, style: "normal", weight: 500 },
      ],
    },
  );
}
