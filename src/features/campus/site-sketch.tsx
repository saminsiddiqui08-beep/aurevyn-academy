"use client";

import { t } from "@/i18n/en";

const ZONES = [
  { id: "commons", label: "A", d: "M300 70 H620 V170 H300 Z", lx: 460, ly: 126 },
  { id: "labs", label: "B", d: "M640 70 H790 V280 H640 Z", lx: 715, ly: 180 },
  { id: "art", label: "C", d: "M640 300 H790 V400 H640 Z", lx: 715, ly: 355 },
  { id: "blackbox", label: "D", d: "M300 430 H560 V520 H300 Z", lx: 430, ly: 480 },
  { id: "field", label: "E", d: "M40 70 H260 V520 H40 Z", lx: 150, ly: 300 },
  { id: "roof", label: "F", d: "M420 20 H560 V58 H420 Z", lx: 490, ly: 44 },
  { id: "early", label: "G", d: "M580 430 H790 V520 H580 Z", lx: 685, ly: 480 },
];

export function SiteSketch() {
  const spaces = t.pages.campus.spaces;
  const open = (id: string) => {
    window.dispatchEvent(new CustomEvent("aurevyn:open-space", { detail: id }));
  };
  return (
    <figure className="site-sketch rounded-[24px] border border-line-strong bg-surface p-4 sm:p-6">
      <svg
        viewBox="0 0 830 560"
        className="h-auto w-full"
        role="group"
        aria-label="Illustrative site sketch with seven zones"
      >
        <defs>
          <pattern
            id="hatch"
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="8"
              stroke="currentColor"
              strokeOpacity="0.12"
              strokeWidth="2"
            />
          </pattern>
        </defs>
        <rect
          x="300"
          y="190"
          width="320"
          height="220"
          rx="6"
          fill="url(#hatch)"
          stroke="currentColor"
          strokeOpacity="0.25"
          strokeDasharray="4 5"
        />
        <circle
          cx="460"
          cy="300"
          r="46"
          fill="var(--teal)"
          fillOpacity="0.15"
          stroke="var(--teal)"
          strokeOpacity="0.6"
        />
        <text
          x="460"
          y="304"
          textAnchor="middle"
          className="fill-current font-mono text-[11px] tracking-[0.18em]"
        >
          RAIN TREE
        </text>
        <text
          x="460"
          y="395"
          textAnchor="middle"
          className="fill-current font-mono text-[10px] tracking-[0.2em] opacity-60"
        >
          COURTYARD
        </text>
        {ZONES.map((zone) => {
          const space = spaces.find((s) => s.id === zone.id)!;
          return (
            <a
              key={zone.id}
              href={`#zone-${zone.id}`}
              onClick={(e) => {
                e.preventDefault();
                open(zone.id);
              }}
              className="sketch-zone cursor-pointer focus:outline-none"
            >
              <path
                d={zone.d}
                className="zone-shape"
                fill="var(--surface-raised)"
                stroke="currentColor"
                strokeOpacity="0.5"
                strokeWidth="1.2"
              />
              <text
                x={zone.lx}
                y={zone.ly - 6}
                textAnchor="middle"
                className="fill-current font-mono text-[14px] font-medium"
              >
                {zone.label}
              </text>
              <text
                x={zone.lx}
                y={zone.ly + 12}
                textAnchor="middle"
                className="fill-current text-[11px] opacity-70"
              >
                {space.name}
              </text>
            </a>
          );
        })}
        <path d="M20 540 H 810" stroke="currentColor" strokeOpacity="0.3" />
        <text
          x="20"
          y="555"
          className="fill-current font-mono text-[9px] tracking-[0.2em] opacity-60"
        >
          N ↑ · ILLUSTRATIVE · NOT TO SCALE
        </text>
      </svg>
    </figure>
  );
}
