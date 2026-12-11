import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Kind = "primary" | "secondary" | "light" | "ghost";

const kinds: Record<Kind, string> = {
  primary: "btn-primary bg-accent text-on-accent",
  secondary: "btn-secondary text-fg",
  light: "btn-primary btn-light bg-chalk text-ink",
  ghost: "btn-secondary text-chalk",
};

export function buttonClass(kind: Kind = "primary", extra = "") {
  return `btn group ${kinds[kind]} ${extra}`;
}

export function ButtonLink({
  href,
  children,
  kind = "primary",
  className = "",
  arrow = true,
  prefetch,
}: {
  href: string;
  children: React.ReactNode;
  kind?: Kind;
  className?: string;
  arrow?: boolean;
  prefetch?: boolean;
}) {
  return (
    <Link
      href={href}
      prefetch={prefetch}
      className={buttonClass(kind, className)}
      data-magnetic={kind === "primary" || kind === "light" ? "" : undefined}
    >
      <span className="btn-label">{children}</span>
      {arrow && <ArrowRight aria-hidden className="btn-arrow size-4" strokeWidth={1.8} />}
    </Link>
  );
}

export function Button({
  children,
  kind = "primary",
  className = "",
  arrow = false,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { kind?: Kind; arrow?: boolean }) {
  return (
    <button className={buttonClass(kind, className)} {...rest}>
      <span className="btn-label">{children}</span>
      {arrow && <ArrowRight aria-hidden className="btn-arrow size-4" strokeWidth={1.8} />}
    </button>
  );
}
