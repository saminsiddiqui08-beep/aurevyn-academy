export function Card({
  title,
  action,
  children,
  className = "",
  id,
}: {
  title?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={`app-card scroll-mt-24 rounded-2xl border border-line bg-white/75 p-5 ${className}`}
      aria-label={title}
    >
      {(title || action) && (
        <div className="mb-4 flex items-center justify-between gap-3">
          {title && <h2 className="text-[1.02rem] font-semibold">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function Empty({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-xl border border-dashed border-line-strong px-4 py-6 text-center text-sm text-muted">
      {children}
    </p>
  );
}

export function Skeleton({ lines = 3 }: { lines?: number }) {
  return (
    <div aria-hidden className="space-y-2.5">
      {Array.from({ length: lines }, (_, i) => (
        <div key={i} className="skeleton h-4 rounded-md" style={{ width: `${90 - i * 14}%` }} />
      ))}
    </div>
  );
}

export function Stat({
  label,
  value,
  note,
}: {
  label: string;
  value: React.ReactNode;
  note?: string;
}) {
  return (
    <div className="app-card rounded-2xl border border-line bg-white/75 p-5">
      <p className="text-sm text-muted">{label}</p>
      <p
        className="tabular mt-2 text-3xl font-semibold"
        data-testid={`stat-${label.toLowerCase().replace(/[^a-z]+/g, "-")}`}
      >
        {value}
      </p>
      {note && <p className="mt-1 text-xs text-muted">{note}</p>}
    </div>
  );
}

export function Bars({
  rows,
  label,
}: {
  rows: { label: string; value: number; color?: string }[];
  label: string;
}) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  return (
    <figure aria-label={label}>
      <ul className="space-y-2.5">
        {rows.map((row) => (
          <li
            key={row.label}
            className="grid grid-cols-[minmax(0,9.5rem)_1fr_2rem] items-center gap-3 text-sm"
          >
            <span className="truncate text-muted">{row.label}</span>
            <svg
              viewBox="0 0 100 10"
              preserveAspectRatio="none"
              className="h-2.5 w-full overflow-visible"
              aria-hidden
            >
              <rect x="0" y="0" width="100" height="10" rx="5" fill="rgb(15 27 45 / 0.07)" />
              <rect
                className="bar-fill"
                x="0"
                y="0"
                width={(row.value / max) * 100}
                height="10"
                rx="5"
                fill={row.color ?? "var(--academic-blue)"}
              />
            </svg>
            <span className="tabular text-right font-medium">{row.value}</span>
          </li>
        ))}
      </ul>
      <figcaption className="sr-only">
        {rows.map((r) => `${r.label}: ${r.value}`).join(", ")}
      </figcaption>
    </figure>
  );
}
