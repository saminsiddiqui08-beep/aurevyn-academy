"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { PageTitle } from "./admin-shell";
import { Empty, Skeleton } from "@/components/app/bits";
import { Drawer } from "@/components/app/drawer";
import { useData } from "@/data/use-data";
import { repos } from "@/data/repos";
import { STAGES, gradeById, stageForGrade } from "@/domain/stages";
import { formatDate, formatTime } from "@/domain/dates";
import { useUi } from "@/stores/ui";
import type { Enquiry } from "@/domain/schemas";

const STATUS_TEXT: Record<Enquiry["contactStatus"], string> = {
  new: "New",
  contacted: "Contacted",
  invited: "Invited to apply",
};

export function Enquiries() {
  const { data } = useData((r) => r.enquiries.all(), ["enquiries"]);
  const toast = useUi((s) => s.toast);
  const [query, setQuery] = useState("");
  const [stage, setStage] = useState("");
  const [year, setYear] = useState("");
  const [contact, setContact] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (data ?? [])
      .filter((e) => !stage || stageForGrade(e.gradeId)?.id === stage)
      .filter((e) => !year || e.academicYear === year)
      .filter((e) => !contact || e.contactStatus === contact)
      .filter(
        (e) =>
          !q ||
          `${e.guardianName} ${e.email} ${e.reference} ${e.studentName ?? ""}`
            .toLowerCase()
            .includes(q),
      )
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [data, query, stage, year, contact]);
  const open = data?.find((e) => e.id === openId) ?? null;

  async function setStatus(status: Enquiry["contactStatus"]) {
    if (!open) return;
    await repos().enquiries.setContactStatus(open.id, status);
    if (status === "invited") {
      try {
        await navigator.clipboard.writeText(`${window.location.origin}/admissions/apply`);
        toast("Marked as invited. Application link copied to send to the family");
      } catch {
        toast("Marked as invited to apply");
      }
    } else toast("Marked as contacted");
  }

  return (
    <>
      <PageTitle
        title="Enquiries"
        intro="Questions and visit requests from families. Newest first."
      />
      <div className="mb-5 grid gap-3 md:grid-cols-[1fr_auto_auto_auto]">
        <label className="relative">
          <span className="sr-only">Search enquiries</span>
          <Search
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted"
          />
          <input
            className="app-input pl-9"
            placeholder="Search name, email or reference"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <label>
          <span className="sr-only">Stage</span>
          <select className="app-input" value={stage} onChange={(e) => setStage(e.target.value)}>
            <option value="">All stages</option>
            {STAGES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="sr-only">Year</span>
          <select className="app-input" value={year} onChange={(e) => setYear(e.target.value)}>
            <option value="">All years</option>
            <option value="2027-28">2027-28</option>
            <option value="2028-29">2028-29</option>
          </select>
        </label>
        <label>
          <span className="sr-only">Contact status</span>
          <select
            className="app-input"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
          >
            <option value="">Any contact status</option>
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="invited">Invited</option>
          </select>
        </label>
      </div>
      {!data ? (
        <Skeleton lines={6} />
      ) : rows.length === 0 ? (
        <Empty>No enquiries match.</Empty>
      ) : (
        <ul
          className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white/80"
          data-testid="enquiries-list"
        >
          {rows.map((e) => (
            <li key={e.id}>
              <button
                type="button"
                onClick={() => setOpenId(e.id)}
                className="grid w-full gap-1 px-4 py-3.5 text-left hover:bg-ink/[0.03] md:grid-cols-[1.2fr_1fr_8rem_8rem] md:items-center md:gap-4"
              >
                <span>
                  <span className="block font-medium">{e.guardianName}</span>
                  <span className="block text-xs text-muted">
                    {e.reference} · {e.kind === "visit" ? "Visit request" : "Enquiry"}
                  </span>
                </span>
                <span className="text-sm">
                  {gradeById(e.gradeId)?.label} · {e.academicYear}
                </span>
                <span className="tabular text-sm text-muted">
                  {formatDate(e.createdAt, { year: undefined, month: "short" })}
                </span>
                <span
                  className={`justify-self-start rounded-full px-2.5 py-1 text-xs font-medium ${e.contactStatus === "new" ? "bg-[var(--academic-blue)]/10 text-[var(--academic-blue)]" : "bg-ink/5"}`}
                >
                  {STATUS_TEXT[e.contactStatus]}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
      <Drawer
        open={!!open}
        title={open ? `${open.guardianName} · ${open.reference}` : ""}
        onClose={() => setOpenId(null)}
        footer={
          open && (
            <>
              <button
                type="button"
                className="app-btn app-btn-quiet"
                onClick={() => setStatus("contacted")}
                disabled={open.contactStatus !== "new"}
              >
                Mark as contacted
              </button>
              <button
                type="button"
                className="app-btn app-btn-primary"
                onClick={() => setStatus("invited")}
                disabled={open.contactStatus === "invited"}
              >
                Invite to apply
              </button>
            </>
          )
        }
      >
        {open && (
          <dl className="space-y-4 text-sm">
            {[
              ["Type", open.kind === "visit" ? "Visit request" : "Enquiry"],
              ["Status", STATUS_TEXT[open.contactStatus]],
              ["Received", `${formatDate(open.createdAt)} ${formatTime(open.createdAt)}`],
              ["Email", open.email],
              ["Phone", open.phone],
              ["Child", open.studentName || "Not given"],
              ["Grade", `${gradeById(open.gradeId)?.label} · ${stageForGrade(open.gradeId)?.name}`],
              ["Year", open.academicYear],
              ["Prefers", open.contactMethod],
              ...(open.kind === "visit"
                ? [["Preferred visit date", open.visitDate || "Any weekday"]]
                : []),
              ["Message", open.message || "No message"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs text-muted">{k}</dt>
                <dd className="mt-0.5 break-words">{v}</dd>
              </div>
            ))}
          </dl>
        )}
      </Drawer>
    </>
  );
}
