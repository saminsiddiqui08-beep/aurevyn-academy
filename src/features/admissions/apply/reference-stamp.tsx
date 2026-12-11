export function ReferenceStamp({ reference }: { reference: string }) {
  return (
    <div
      className="reference-stamp relative mx-auto size-56 sm:size-64"
      role="img"
      aria-label={`Application reference ${reference}`}
      data-testid="reference-stamp"
    >
      <svg
        viewBox="0 0 200 200"
        className="absolute inset-0 size-full text-teal"
        fill="none"
        aria-hidden
      >
        <circle
          className="stamp-ring"
          cx="100"
          cy="100"
          r="94"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle
          cx="100"
          cy="100"
          r="80"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeDasharray="2 4"
        />
        <defs>
          <path id="stamp-arc" d="M100 100 m-66 0 a66 66 0 1 1 132 0 a66 66 0 1 1 -132 0" />
        </defs>
        <text className="fill-current font-mono text-[9.5px] tracking-[0.32em]">
          <textPath href="#stamp-arc" startOffset="0">
            AUREVYN ACADEMY · ADMISSIONS · 2027-28 ·
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="eyebrow text-muted">Reference</span>
        <span
          className="mt-1 font-mono text-[1.35rem] font-medium tracking-[0.08em] sm:text-[1.55rem]"
          data-testid="application-reference"
        >
          {reference}
        </span>
      </div>
    </div>
  );
}
