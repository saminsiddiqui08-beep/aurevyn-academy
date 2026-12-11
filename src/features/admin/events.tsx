"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { PageTitle } from "./admin-shell";
import { Empty, Skeleton } from "@/components/app/bits";
import { ConfirmDialog, Drawer } from "@/components/app/drawer";
import { AppField, fromLocalInput, toLocalInput, validate } from "@/components/app/form-bits";
import { useData } from "@/data/use-data";
import { repos } from "@/data/repos";
import {
  eventCategorySchema,
  eventSchema,
  type Audience,
  type SchoolEvent,
} from "@/domain/schemas";
import { addDays, formatShortDate, formatTime, isUpcoming } from "@/domain/dates";
import { useUi } from "@/stores/ui";

type Draft = {
  id?: string;
  slug?: string;
  title: string;
  summary: string;
  body: string;
  category: SchoolEvent["category"];
  start: string;
  end: string;
  location: string;
  audience: Audience;
  classId: string;
  published: boolean;
  image?: string;
};

export function EventsAdmin() {
  const { data } = useData((r) => r.events.all(), ["events"]);
  const toast = useUi((s) => s.toast);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [deleting, setDeleting] = useState<SchoolEvent | null>(null);

  function blank(): Draft {
    const start = addDays(new Date(), 7);
    start.setUTCHours(4, 0, 0, 0);
    return {
      title: "",
      summary: "",
      body: "",
      category: "Community",
      start: toLocalInput(start.toISOString()),
      end: toLocalInput(new Date(start.getTime() + 2 * 3600_000).toISOString()),
      location: "Main courtyard",
      audience: "public",
      classId: "7B",
      published: true,
    };
  }

  async function save() {
    if (!draft) return;
    const candidate = {
      id: draft.id ?? "new",
      slug: draft.slug ?? "pending",
      title: draft.title,
      summary: draft.summary,
      body: draft.body,
      category: draft.category,
      start: draft.start ? fromLocalInput(draft.start) : "",
      end: draft.end ? fromLocalInput(draft.end) : "",
      location: draft.location,
      audience: draft.audience,
      ...(draft.audience === "class" ? { classId: draft.classId } : {}),
      published: draft.published,
      ...(draft.image ? { image: draft.image } : {}),
    };
    const result = validate(eventSchema, candidate);
    if (!result.ok) return setErrors(result.errors);
    if (new Date(candidate.end) < new Date(candidate.start))
      return setErrors({ end: "The end has to come after the start" });
    const { id: _id, slug: _slug, ...rest } = candidate;
    await repos().events.save(draft.id ? { ...rest, id: draft.id, slug: draft.slug } : rest);
    toast(draft.id ? "Event updated" : "Event created");
    setDraft(null);
    setErrors({});
  }

  const sorted = [...(data ?? [])].sort((a, b) => b.start.localeCompare(a.start));
  return (
    <>
      <PageTitle
        title="Events"
        intro="Upcoming or past is worked out from the date. Public events appear on the website and the home page."
        action={
          <button
            type="button"
            className="app-btn app-btn-primary"
            data-testid="new-event"
            onClick={() => {
              setErrors({});
              setDraft(blank());
            }}
          >
            <Plus aria-hidden className="size-4" /> New event
          </button>
        }
      />
      {!data ? (
        <Skeleton lines={6} />
      ) : sorted.length === 0 ? (
        <Empty>No events yet.</Empty>
      ) : (
        <ul
          className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white/80"
          data-testid="events-admin"
        >
          {sorted.map((e) => (
            <li key={e.id} className="flex flex-wrap items-center gap-3 px-4 py-3.5">
              <span className="min-w-0 flex-1">
                <span className="block font-medium">{e.title}</span>
                <span className="tabular block text-xs text-muted">
                  {formatShortDate(e.start)} · {formatTime(e.start)} · {e.category} ·{" "}
                  {e.audience === "class" ? `Class ${e.classId}` : e.audience}
                </span>
              </span>
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-medium ${isUpcoming(e) ? "bg-[var(--academic-blue)]/10 text-[var(--academic-blue)]" : "bg-ink/5 text-muted"}`}
              >
                {isUpcoming(e) ? "Upcoming" : "Past"}
              </span>
              {!e.published && (
                <span className="rounded-full bg-ink/5 px-2.5 py-1 text-xs">Unpublished</span>
              )}
              <span className="flex gap-1.5">
                <button
                  type="button"
                  className="app-btn app-btn-quiet px-3"
                  aria-label={`Edit ${e.title}`}
                  onClick={() => {
                    setErrors({});
                    setDraft({
                      ...e,
                      start: toLocalInput(e.start),
                      end: toLocalInput(e.end),
                      classId: e.classId ?? "7B",
                    });
                  }}
                >
                  <Pencil aria-hidden className="size-4" />
                </button>
                <button
                  type="button"
                  className="app-btn app-btn-quiet px-3"
                  aria-label={`Delete ${e.title}`}
                  onClick={() => setDeleting(e)}
                >
                  <Trash2 aria-hidden className="size-4" />
                </button>
              </span>
            </li>
          ))}
        </ul>
      )}
      <Drawer
        wide
        open={!!draft}
        title={draft?.id ? "Edit event" : "New event"}
        onClose={() => setDraft(null)}
        footer={
          <>
            <button type="button" className="app-btn app-btn-quiet" onClick={() => setDraft(null)}>
              Cancel
            </button>
            <button
              type="button"
              className="app-btn app-btn-primary"
              onClick={save}
              data-testid="save-event"
            >
              Save event
            </button>
          </>
        }
      >
        {draft && (
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <AppField id="ev-title" label="Title" error={errors.title}>
                <input
                  id="ev-title"
                  className="app-input"
                  value={draft.title}
                  onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                />
              </AppField>
            </div>
            <div className="sm:col-span-2">
              <AppField id="ev-summary" label="One-line summary" error={errors.summary}>
                <input
                  id="ev-summary"
                  className="app-input"
                  value={draft.summary}
                  onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
                />
              </AppField>
            </div>
            <AppField id="ev-start" label="Starts (Dhaka)" error={errors.start}>
              <input
                id="ev-start"
                type="datetime-local"
                className="app-input"
                value={draft.start}
                onChange={(e) => setDraft({ ...draft, start: e.target.value })}
              />
            </AppField>
            <AppField id="ev-end" label="Ends (Dhaka)" error={errors.end}>
              <input
                id="ev-end"
                type="datetime-local"
                className="app-input"
                value={draft.end}
                onChange={(e) => setDraft({ ...draft, end: e.target.value })}
              />
            </AppField>
            <AppField id="ev-cat" label="Category">
              <select
                id="ev-cat"
                className="app-input"
                value={draft.category}
                onChange={(e) =>
                  setDraft({ ...draft, category: e.target.value as Draft["category"] })
                }
              >
                {eventCategorySchema.options.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </AppField>
            <AppField id="ev-loc" label="Location" error={errors.location}>
              <input
                id="ev-loc"
                className="app-input"
                value={draft.location}
                onChange={(e) => setDraft({ ...draft, location: e.target.value })}
              />
            </AppField>
            <AppField id="ev-aud" label="Audience">
              <select
                id="ev-aud"
                className="app-input"
                value={draft.audience}
                onChange={(e) => setDraft({ ...draft, audience: e.target.value as Audience })}
              >
                <option value="public">Public and everyone</option>
                <option value="parents">Parents</option>
                <option value="students">Students</option>
                <option value="staff">Staff</option>
                <option value="class">One class</option>
              </select>
            </AppField>
            {draft.audience === "class" ? (
              <AppField id="ev-class" label="Class">
                <select
                  id="ev-class"
                  className="app-input"
                  value={draft.classId}
                  onChange={(e) => setDraft({ ...draft, classId: e.target.value })}
                >
                  <option value="7B">7B</option>
                  <option value="3A">3A</option>
                </select>
              </AppField>
            ) : (
              <span />
            )}
            <div className="sm:col-span-2">
              <AppField id="ev-body" label="Description" error={errors.body}>
                <textarea
                  id="ev-body"
                  rows={4}
                  className="app-input"
                  value={draft.body}
                  onChange={(e) => setDraft({ ...draft, body: e.target.value })}
                />
              </AppField>
            </div>
            <label className="flex items-center gap-3 text-sm sm:col-span-2">
              <input
                type="checkbox"
                className="size-5 accent-[var(--academic-blue)]"
                checked={draft.published}
                onChange={(e) => setDraft({ ...draft, published: e.target.checked })}
              />{" "}
              Published
            </label>
          </div>
        )}
      </Drawer>
      <ConfirmDialog
        open={!!deleting}
        title="Delete this event?"
        text={`"${deleting?.title ?? ""}" will be removed from the website and calendars.`}
        onCancel={() => setDeleting(null)}
        onConfirm={async () => {
          if (deleting) await repos().events.remove(deleting.id);
          toast("Event deleted");
          setDeleting(null);
        }}
      />
    </>
  );
}
