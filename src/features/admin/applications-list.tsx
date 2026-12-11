"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Flag, Search } from "lucide-react";
import { PageTitle } from "./admin-shell";
import { Empty, Skeleton } from "@/components/app/bits";
import { StatusBadge } from "@/components/app/status-badge";
import { useData } from "@/data/use-data";
import { GRADES, gradeById } from "@/domain/stages";
import { APPLICATION_STATUSES, STATUS_LABELS } from "@/domain/status";
import { formatShortDate } from "@/domain/dates";

export function ApplicationsList() {
  const { data } = useData((r) => r.applications.all(), ["applications"]);
  const [query, setQuery] = useState("");
  const [grade, setGrade] = useState("");
  const [year, setYear] = useState("");
  const [status, setStatus] = useState("");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (data ?? [])
      .filter((a) => a.status !== "draft")
      .filter((a) => !grade || a.form.student.gradeId === grade)
      .filter((a) => !year || a.form.student.academicYear === year)
      .filter((a) => !status || a.status === status)
      .filter(
        (a) =>
          !q ||
          a.reference.toLowerCase().includes(q) ||
          (a.form.student.fullName ?? "").toLowerCase().includes(q),
      )
      .sort((a, b) => (b.submittedAt ?? b.createdAt).localeCompare(a.submittedAt ?? a.createdAt));
  }, [data, query, grade, year, status]);

  return (
    <>
      <PageTitle title="Admissions" intro="Applications submitted for 2027-28 and beyond." />
      <div className="mb-5 grid gap-3 md:grid-cols-[1fr_auto_auto_auto]">
        <label className="relative">
          <span className="sr-only">Search by reference or student name</span>
          <Search
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted"
          />
          <input
            className="app-input pl-9"
            placeholder="Search reference or name"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            data-testid="app-search"
          />
        </label>
        <label>
          <span className="sr-only">Grade</span>
          <select className="app-input" value={grade} onChange={(e) => setGrade(e.target.value)}>
            <option value="">All grades</option>
            {GRADES.map((g) => (
              <option key={g.id} value={g.id}>
                {g.label}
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
          <span className="sr-only">Status</span>
          <select className="app-input" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">All statuses</option>
            {APPLICATION_STATUSES.filter((s) => s !== "draft").map((s) => (
              <option key={s} value={s}>
                {STATUS_LABELS[s]}
              </option>
            ))}
          </select>
        </label>
      </div>
      {!data ? (
        <Skeleton lines={6} />
      ) : rows.length === 0 ? (
        <Empty>No applications match these filters.</Empty>
      ) : (
        <>
          <div className="hidden max-h-[70vh] overflow-auto rounded-2xl border border-line bg-white/80 md:block">
            <table className="w-full text-left text-sm" data-testid="applications-table">
              <thead className="sticky top-0 z-10 bg-[#efe9df] text-xs text-muted">
                <tr>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Reference
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Student
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Grade
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Year
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Status
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Submitted
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {rows.map((a) => (
                  <tr key={a.id} className="hover:bg-ink/[0.03]">
                    <td className="px-4 py-3 font-mono">
                      <Link
                        href={`/admin/admissions/${a.id}`}
                        className="font-medium text-[var(--academic-blue)] underline-offset-4 hover:underline"
                      >
                        {a.reference}
                      </Link>
                    </td>
                    <td className="px-4 py-3">
                      {a.form.student.fullName}
                      {a.followUp && (
                        <Flag
                          aria-label="Flagged for follow-up"
                          className="ml-2 inline size-3.5 text-[#9a3b2e]"
                        />
                      )}
                    </td>
                    <td className="px-4 py-3">{gradeById(a.form.student.gradeId ?? "")?.label}</td>
                    <td className="px-4 py-3">{a.form.student.academicYear}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={a.status} size="sm" />
                    </td>
                    <td className="tabular px-4 py-3 text-muted">
                      {a.submittedAt ? formatShortDate(a.submittedAt) : ""}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="space-y-3 md:hidden" data-testid="applications-cards">
            {rows.map((a) => (
              <li key={a.id}>
                <Link
                  href={`/admin/admissions/${a.id}`}
                  className="block rounded-2xl border border-line bg-white/80 p-4"
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-medium">{a.reference}</span>
                    <StatusBadge status={a.status} size="sm" />
                  </span>
                  <span className="mt-2 block font-medium">{a.form.student.fullName}</span>
                  <span className="block text-sm text-muted">
                    {gradeById(a.form.student.gradeId ?? "")?.label} · {a.form.student.academicYear}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
