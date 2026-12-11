import { t } from "@/i18n/en";

type Variant = "color" | "ink" | "chalk" | "current";

const palette: Record<Variant, { stroke: string; node: string; line: string }> = {
  color: { stroke: "#0F1B2D", node: "#0F7F78", line: "#2A47C9" },
  ink: { stroke: "#0F1B2D", node: "#0F1B2D", line: "#0F1B2D" },
  chalk: { stroke: "#F7F4EE", node: "#F7F4EE", line: "#F7F4EE" },
  current: { stroke: "currentColor", node: "var(--teal)", line: "currentColor" },
};

export function Monogram({
  variant = "current",
  size = 40,
  className,
  title,
}: {
  variant?: Variant;
  size?: number;
  className?: string;
  title?: string;
}) {
  const c = palette[variant];
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      fill="none"
    >
      <path
        data-draw
        d="M9.5 43 C14 31 18.5 19.5 24 8.5"
        stroke={c.stroke}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        data-draw
        d="M38.5 43 C34 31 29.5 19.5 24 8.5"
        stroke={c.stroke}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path data-draw d="M2.5 30.5 H45.5" stroke={c.line} strokeWidth="1.4" strokeLinecap="round" />
      <path
        d="M24 2.5 V5"
        stroke={c.stroke}
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.7"
      />
      <circle data-node cx="24" cy="8.5" r="3" fill={c.node} />
    </svg>
  );
}

export function Wordmark({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <span className={`inline-flex flex-col leading-none ${className ?? ""}`}>
      <span className="font-sans text-[0.98rem] font-medium tracking-[0.34em]">{t.brand.name}</span>{" "}
      {!compact && (
        <span className="mt-[0.32rem] font-sans text-[0.5rem] font-medium tracking-[0.62em] opacity-75">
          {t.brand.academy}
        </span>
      )}
    </span>
  );
}

export function Logo({ className, compact }: { className?: string; compact?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className ?? ""}`}>
      <Monogram size={36} />
      <Wordmark compact={compact} />
    </span>
  );
}
