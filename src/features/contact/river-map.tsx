export function RiverMap() {
  return (
    <figure className="river-map rounded-[28px] border border-line p-4">
      <svg
        viewBox="0 0 800 520"
        className="h-auto w-full"
        role="img"
        aria-labelledby="map-svg-title"
      >
        <title id="map-svg-title">
          Illustrative sketch of the rivers around Dhaka with a marker for the concept school
        </title>
        <g fill="none" stroke="var(--teal)" strokeLinecap="round">
          <path
            d="M90 40 C 120 140 70 230 120 320 S 230 470 330 500"
            strokeWidth="14"
            strokeOpacity="0.28"
          />
          <path d="M90 40 C 120 140 70 230 120 320 S 230 470 330 500" strokeWidth="1.5" />
          <path
            d="M330 500 C 430 470 520 490 610 440 S 720 300 760 240"
            strokeWidth="18"
            strokeOpacity="0.28"
          />
          <path d="M330 500 C 430 470 520 490 610 440 S 720 300 760 240" strokeWidth="1.5" />
          <path
            d="M520 20 C 560 90 600 150 640 210 S 720 240 760 240"
            strokeWidth="10"
            strokeOpacity="0.25"
          />
          <path d="M520 20 C 560 90 600 150 640 210 S 720 240 760 240" strokeWidth="1.2" />
          <path d="M90 40 C 220 30 380 10 520 20" strokeWidth="8" strokeOpacity="0.2" />
          <path d="M90 40 C 220 30 380 10 520 20" strokeWidth="1" strokeDasharray="4 6" />
        </g>
        <g
          fill="currentColor"
          className="font-mono"
          fontSize="11"
          letterSpacing="2.5"
          opacity="0.65"
        >
          <text x="40" y="250" transform="rotate(-80 40 250)">
            TURAG
          </text>
          <text x="420" y="505">
            BURIGANGA
          </text>
          <text x="650" y="160" transform="rotate(55 650 160)">
            BALU
          </text>
          <text x="250" y="24">
            TONGI KHAL
          </text>
        </g>
        <g stroke="currentColor" strokeOpacity="0.08">
          {Array.from({ length: 9 }, (_, i) => (
            <path
              key={i}
              d={`M${160 + i * 18} ${120 + i * 10} C ${300 + i * 10} ${80 + i * 14}, ${460 - i * 6} ${200 + i * 12}, ${600 - i * 14} ${180 + i * 16}`}
              fill="none"
            />
          ))}
        </g>
        <g transform="translate(410 270)">
          <circle r="38" fill="var(--highlight)" fillOpacity="0.12" className="map-pulse" />
          <circle r="16" fill="var(--highlight)" fillOpacity="0.22" />
          <circle r="6" fill="var(--highlight)" />
          <path d="M6 -6 L 60 -60 H 170" stroke="currentColor" strokeOpacity="0.6" fill="none" />
          <text
            x="66"
            y="-68"
            fill="currentColor"
            className="font-mono"
            fontSize="12"
            letterSpacing="2"
          >
            AUREVYN (CONCEPT)
          </text>
          <text
            x="66"
            y="-44"
            fill="currentColor"
            className="font-mono"
            fontSize="10"
            letterSpacing="2"
            opacity="0.6"
          >
            23.81° N · 90.41° E
          </text>
        </g>
      </svg>
      <figcaption className="eyebrow mt-3 text-muted">ILLUSTRATIVE · NOT A REAL MAP</figcaption>
    </figure>
  );
}
