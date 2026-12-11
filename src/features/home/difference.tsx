import { Eyebrow } from "@/components/ui/eyebrow";
import { t } from "@/i18n/en";

const MARKS = [
  <path key="a" d="M6 30 Q 18 6 30 18 T 54 10" />,
  <path key="b" d="M8 34 L 20 12 L 32 28 L 44 8 L 54 22" />,
  <path key="c" d="M30 6 A 14 14 0 1 1 29.9 6 M30 14 A 6 6 0 1 1 29.9 14" />,
  <path key="d" d="M6 20 H 54 M30 6 V 34 M12 10 L 48 30" />,
];

export function Difference() {
  const d = t.home.difference;
  return (
    <section
      data-cv
      data-section-tone="ink"
      data-tone="ink"
      aria-labelledby="difference-title"
      className="relative isolate overflow-hidden py-24 lg:py-36"
    >
      <div aria-hidden className="ink-wash-frame">
        <div className="ink-wash" data-pause-offscreen />
      </div>
      <div className="wrap relative">
        <Eyebrow tone="teal">{d.eyebrow}</Eyebrow>
        <h2 id="difference-title" className="display mt-5 max-w-3xl text-display-lg">
          {d.title}
        </h2>
        <ol className="mt-16 grid gap-px overflow-hidden rounded-[28px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {d.pillars.map((pillar, index) => (
            <li
              key={pillar.title}
              className="difference-card relative flex min-h-[22rem] flex-col bg-surface p-7 lg:p-8"
              data-reveal
            >
              <div className="flex items-center justify-between">
                <span className="eyebrow text-muted">{String(index + 1).padStart(2, "0")}</span>
                <span className="eyebrow text-[#f0b252]">{pillar.tag}</span>
              </div>
              <svg
                aria-hidden
                viewBox="0 0 60 40"
                className="mt-10 h-12 w-[4.5rem] text-teal"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
              >
                {MARKS[index]}
              </svg>
              <h3 className="display mt-auto pt-10 text-[2.2rem] leading-none">{pillar.title}</h3>
              <p className="mt-4 text-muted">{pillar.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
