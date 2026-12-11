import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Photo } from "@/components/ui/photo";
import { Eyebrow } from "@/components/ui/eyebrow";
import { RiverMotion } from "./river-motion";
import { t } from "@/i18n/en";

const IMAGES = ["river-question", "river-field-notes", "river-testing", "river-exhibition"];
const NOTES = [
  [
    { x: 52, y: 58, label: "SAMPLE 01 · GHAT STEPS" },
    { x: 30, y: 40, label: "HAND-DRAWN BASIN MAP" },
  ],
  [
    { x: 62, y: 70, label: "06:40 · LOW TIDE" },
    { x: 28, y: 46, label: "BOTTLE B · LABELLED" },
  ],
  [
    { x: 48, y: 52, label: "PH 7.4 · TURBIDITY HIGH" },
    { x: 72, y: 34, label: "REPEAT READING" },
  ],
  [
    { x: 36, y: 42, label: "FINDINGS · 3 SITES" },
    { x: 66, y: 60, label: "RESIDENTS' QUESTIONS" },
  ],
];

export function RiverQuestion() {
  const r = t.home.river;
  return (
    <section
      id="river"
      data-section-tone="ink"
      data-tone="ink"
      aria-labelledby="river-title"
      className="river relative isolate"
    >
      <div aria-hidden className="ink-wash-frame">
        <div className="ink-wash" data-pause-offscreen />
      </div>
      <div data-river-intro className="river-intro relative">
        <div className="wrap relative pt-24 pb-12 lg:pt-32">
          <Eyebrow tone="teal">{r.eyebrow}</Eyebrow>
          <h2 id="river-title" className="display mt-5 text-display-xl">
            The <em className="gradient-word">River</em> Question
          </h2>
        </div>
      </div>
      <div data-river-dive className="river-dive relative h-[110vh]">
        <div className="sticky top-0 h-svh overflow-hidden">
          <div data-river-jar className="absolute inset-0 [clip-path:circle(9%_at_40%_44%)]">
            <Photo
              name="river-question"
              sizes="100vw"
              className="!absolute inset-0"
              focal="50% 50%"
            />
          </div>
          <p
            className="eyebrow absolute bottom-10 left-1/2 -translate-x-1/2 text-chalk/80"
            data-river-dive-label
          >
            ONE JAR OF RIVER WATER
          </p>
        </div>
      </div>
      <div className="wrap relative grid gap-x-12 pb-24 lg:grid-cols-[1.15fr_1fr] lg:pb-32">
        <div data-river-stage className="river-stage">
          <div className="sticky top-[12vh] h-[76vh]">
            <div className="relative size-full overflow-hidden rounded-[28px]">
              {IMAGES.map((name, index) => (
                <div
                  key={name}
                  data-river-image={index}
                  className="river-image absolute inset-0"
                  style={{ zIndex: index }}
                >
                  <Photo
                    name={name}
                    sizes="(min-width: 1024px) 52vw, 100vw"
                    className="!absolute inset-0"
                  />
                  <svg
                    aria-hidden
                    className="river-notes pointer-events-none absolute inset-0 size-full"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    fill="none"
                  >
                    {NOTES[index]!.map((note) => (
                      <g key={note.label}>
                        <circle cx={note.x} cy={note.y} r="0.9" fill="#F7F4EE" />
                        <path
                          data-note-line
                          d={`M${note.x} ${note.y} L ${note.x + 8} ${note.y - 10} L ${note.x + 22} ${note.y - 10}`}
                          stroke="#F7F4EE"
                          strokeWidth="0.25"
                        />
                      </g>
                    ))}
                  </svg>
                  {NOTES[index]!.map((note) => (
                    <span
                      key={note.label}
                      className="river-note-label eyebrow absolute rounded-full bg-ink/60 px-2.5 py-1 text-[0.62rem] text-chalk backdrop-blur"
                      style={{
                        left: `${Math.min(note.x + 8, 70)}%`,
                        top: `calc(${note.y - 10}% - 2.1rem)`,
                      }}
                    >
                      {note.label}
                    </span>
                  ))}
                </div>
              ))}
              <div className="absolute inset-x-0 bottom-0 z-10 flex items-center gap-4 bg-gradient-to-t from-ink/80 to-transparent p-6 text-chalk">
                <span data-river-counter className="eyebrow tabular">
                  01 / 04
                </span>
                <svg
                  aria-hidden
                  viewBox="0 0 200 12"
                  className="h-3 flex-1"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0 6 C 30 0 50 12 80 6 S 140 0 200 6"
                    stroke="#F7F4EE"
                    strokeOpacity="0.3"
                    vectorEffect="non-scaling-stroke"
                  />
                  <path
                    data-river-progress
                    d="M0 6 C 30 0 50 12 80 6 S 140 0 200 6"
                    stroke="#4FC2B7"
                    strokeWidth="2"
                    vectorEffect="non-scaling-stroke"
                    pathLength="1"
                    strokeDasharray="1"
                    strokeDashoffset="0.75"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <ol className="river-chapters">
          {r.chapters.map((chapter, index) => (
            <li
              key={chapter.label}
              data-river-chapter={index}
              className="river-chapter flex flex-col justify-center py-10 lg:min-h-[76vh] lg:py-0"
            >
              <Photo
                name={IMAGES[index]!}
                sizes="100vw"
                frame="round"
                className="river-inline-photo mb-8 aspect-[4/3] lg:hidden"
              />
              <p className="eyebrow text-[#f0b252]">
                {String(index + 1).padStart(2, "0")} · {chapter.label.toUpperCase()}
              </p>
              <h3 className="display mt-4 text-display-md">{chapter.title}</h3>
              <p className="mt-5 max-w-md text-lead text-muted">{chapter.text}</p>
              {index === r.chapters.length - 1 && (
                <Link
                  href="/news/the-river-question"
                  className="btn btn-primary mt-10 self-start bg-accent text-on-accent"
                >
                  <span className="btn-label">{r.read}</span>
                  <ArrowRight aria-hidden className="btn-arrow size-4" />
                </Link>
              )}
            </li>
          ))}
        </ol>
      </div>
      <RiverMotion />
    </section>
  );
}
