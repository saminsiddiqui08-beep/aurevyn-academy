"use client";

import { useRouter } from "next/navigation";
import { ArrowRight, BookOpen, ClipboardList, GraduationCap, Users } from "lucide-react";
import { homeFor } from "@/domain/access";
import { demoAccounts } from "@/data/seed/people";
import { useSession } from "@/stores/session";
import type { Role } from "@/domain/schemas";

const ICONS: Record<Role, typeof Users> = {
  parent: Users,
  student: BookOpen,
  staff: GraduationCap,
  admin: ClipboardList,
};
const TITLES: Record<Role, string> = {
  parent: "Parent",
  student: "Student",
  staff: "Teacher",
  admin: "Administrator",
};

export function RolePicker() {
  const router = useRouter();
  const choose = useSession((s) => s.choose);
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:py-20">
      <p className="text-sm font-medium tracking-[0.14em] text-teal-text uppercase">Demo access</p>
      <h1 className="mt-3 font-display text-[clamp(2.4rem,6vw,4rem)] leading-none">
        Choose who you&apos;d like to be
      </h1>
      <p className="mt-4 max-w-2xl text-muted">
        There&apos;s no real login here. Pick a role to see the portal the way that person would.
        Everyone is fictional, and you can switch at any time.
      </p>
      <p
        className="mt-4 inline-flex rounded-xl border border-line-strong bg-white/70 px-4 py-2.5 text-sm"
        role="note"
      >
        Demo access: no real login, no passwords and nothing leaves this browser.
      </p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {demoAccounts.map((account) => {
          const Icon = ICONS[account.role];
          return (
            <li key={account.id}>
              <button
                type="button"
                onClick={() => {
                  choose(account.role);
                  router.push(homeFor(account.role));
                }}
                className="group flex h-full w-full flex-col rounded-2xl border border-line bg-white/80 p-6 text-left transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[var(--academic-blue)] focus-visible:border-[var(--academic-blue)]"
                data-testid={`role-${account.role}`}
              >
                <span className="flex items-center justify-between">
                  <span className="inline-flex size-11 items-center justify-center rounded-xl bg-ink text-chalk">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <ArrowRight
                    aria-hidden
                    className="size-5 transition-transform duration-200 group-hover:translate-x-1"
                  />
                </span>
                <span className="mt-5 text-sm font-medium tracking-[0.12em] text-teal-text uppercase">
                  {TITLES[account.role]}
                </span>
                <span className="mt-1 text-xl font-semibold">{account.name}</span>
                <span className="mt-2 text-muted">{account.description}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
