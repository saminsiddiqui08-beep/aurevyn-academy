"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageTitle } from "./admin-shell";
import { Bars, Card, Empty, Skeleton, Stat } from "@/components/app/bits";
import { useData } from "@/data/use-data";
import type { Repos } from "@/data/repos";
import {
  applicationsByStage,
  applicationsByStatus,
  awaitingAction,
  newEnquiriesLastDays,
  recentAnnouncements,
  submittedApplications,
  upcomingEvents,
} from "@/domain/metrics";
import { STATUS_LABELS } from "@/domain/status";
import { formatShortDate, formatTime } from "@/domain/dates";

async function load(r: Repos) {
  return {
    applications: await r.applications.all(),
    enquiries: await r.enquiries.all(),
    events: await r.events.all(),
    announcements: await r.announcements.all(),
  };
}

export function AdminDashboard() {
  const { data } = useData(load, ["applications", "enquiries", "events", "announcements"]);
  if (!data)
    return (
      <>
        <PageTitle title="Dashboard" />
        <Skeleton lines={8} />
      </>
    );
  const now = new Date();
  const byStatus = applicationsByStatus(data.applications);
  const byStage = applicationsByStage(data.applications);
  return (
    <>
      <PageTitle
        title="Dashboard"
        intro="Every number here is counted from the records in this browser."
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat
          label="New enquiries"
          value={newEnquiriesLastDays(data.enquiries, 7, now)}
          note="In the last 7 days"
        />
        <Stat
          label="Applications"
          value={submittedApplications(data.applications).length}
          note="Submitted, all statuses"
        />
        <Stat
          label="Needs action"
          value={awaitingAction(data.applications)}
          note="New, missing information or flagged"
        />
        <Stat
          label="Upcoming events"
          value={upcomingEvents(data.events, now, 999).length}
          note="Published and not yet finished"
        />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card title="Applications by status">
          <Bars
            label="Applications by status"
            rows={byStatus.map((row) => ({
              label: STATUS_LABELS[row.status],
              value: row.count,
              color: `var(--status-${row.status})`,
            }))}
          />
        </Card>
        <Card title="Applications by stage">
          <Bars
            label="Applications by stage"
            rows={byStage.map((row) => ({
              label: row.name,
              value: row.count,
              color: "var(--living-teal)",
            }))}
          />
        </Card>
        <Card
          title="Upcoming events"
          action={
            <Link href="/admin/events" className="text-sm font-medium text-[var(--academic-blue)]">
              Manage
            </Link>
          }
        >
          {upcomingEvents(data.events, now, 5).length ? (
            <ul className="divide-y divide-line">
              {upcomingEvents(data.events, now, 5).map((e) => (
                <li key={e.id} className="flex justify-between gap-3 py-2.5 text-sm first:pt-0">
                  <span className="font-medium">{e.title}</span>
                  <span className="tabular shrink-0 text-muted">
                    {formatShortDate(e.start)} · {formatTime(e.start)}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <Empty>No upcoming events.</Empty>
          )}
        </Card>
        <Card
          title="Recent announcements"
          action={
            <Link
              href="/admin/announcements"
              className="text-sm font-medium text-[var(--academic-blue)]"
            >
              Manage
            </Link>
          }
        >
          <ul className="divide-y divide-line">
            {recentAnnouncements(data.announcements, 5).map((a) => (
              <li key={a.id} className="flex justify-between gap-3 py-2.5 text-sm first:pt-0">
                <span className="font-medium">{a.title}</span>
                <span className="shrink-0 text-muted">{a.published ? a.audience : "Draft"}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
      <Card title="Content shortcuts" className="mt-6">
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { href: "/admin/content", label: "Edit the home announcement strip" },
            { href: "/admin/content", label: "Choose featured stories" },
            { href: "/admin/academic", label: "Update stage pages" },
            { href: "/admin/announcements", label: "Post an announcement" },
          ].map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className="flex min-h-14 items-center justify-between gap-3 rounded-xl border border-line bg-white/70 px-4 text-sm font-medium hover:bg-white"
              >
                {item.label}
                <ArrowRight aria-hidden className="size-4 shrink-0" />
              </Link>
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}
