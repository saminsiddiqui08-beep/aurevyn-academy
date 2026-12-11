"use client";

import Link from "next/link";
import { useEffect } from "react";
import { canOpen, homeFor, type PortalArea } from "@/domain/access";
import { useSession } from "@/stores/session";
import { Skeleton } from "@/components/app/bits";

export function RoleGuard({ area, children }: { area: PortalArea; children: React.ReactNode }) {
  const role = useSession((s) => s.role);
  const ready = useSession((s) => s.ready);
  const load = useSession((s) => s.load);
  useEffect(() => {
    if (!ready) load();
  }, [ready, load]);

  if (!ready) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <Skeleton lines={4} />
      </div>
    );
  }
  if (!canOpen(role, area)) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center sm:px-6" data-testid="access-denied">
        <p className="text-sm font-medium tracking-[0.14em] text-teal-text uppercase">
          Not this way
        </p>
        <h1 className="mt-3 font-display text-4xl">This area belongs to another role</h1>
        <p className="mt-4 text-muted">
          {role
            ? "You're signed in to the demo with a different role."
            : "Choose a demo role first."}{" "}
          Pick the role that matches this area to continue.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/portal" className="app-btn app-btn-primary">
            Choose a role
          </Link>
          {role && (
            <Link href={homeFor(role)} className="app-btn app-btn-quiet">
              Back to my dashboard
            </Link>
          )}
        </div>
      </div>
    );
  }
  return <>{children}</>;
}
