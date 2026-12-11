export function Eyebrow({
  children,
  className = "",
  tone = "muted",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "muted" | "teal" | "light";
}) {
  const color =
    tone === "teal" ? "text-teal-text" : tone === "light" ? "text-chalk/85" : "text-muted";
  return (
    <p className={`eyebrow flex items-center gap-3 ${color} ${className}`}>
      <span aria-hidden className="relative flex h-2 w-8 items-center">
        <span className="h-px w-full bg-current opacity-50" />
        <span className="absolute right-0 h-1.5 w-1.5 rounded-full bg-teal" />
      </span>
      <span>{children}</span>
    </p>
  );
}
