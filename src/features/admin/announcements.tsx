"use client";

import { useState } from "react";
import { Eye, EyeOff, Pencil, Plus, Trash2 } from "lucide-react";
import { PageTitle } from "./admin-shell";
import { Empty, Skeleton } from "@/components/app/bits";
import { ConfirmDialog, Drawer } from "@/components/app/drawer";
import { AppField, fromLocalInput, toLocalInput, validate } from "@/components/app/form-bits";
import { useData } from "@/data/use-data";
import { repos, type Repos } from "@/data/repos";
import { announcementSchema, type Announcement, type Audience } from "@/domain/schemas";
import { formatShortDate } from "@/domain/dates";
import { useUi } from "@/stores/ui";

type Draft = {
  id?: string;
  title: string;
  body: string;
  audience: Audience;
  classId: string;
  published: boolean;
  date: string;
  strip: boolean;
};
const AUDIENCES: { value: Audience; label: string }[] = [
  { value: "public", label: "Public website and everyone" },
  { value: "parents", label: "Parents" },
  { value: "students", label: "Students" },
  { value: "staff", label: "Staff" },
  { value: "class", label: "One class" },
];

async function load(r: Repos) {
  return {
    items: await r.announcements.all(),
    site: await r.content.site(),
    classes: await r.school.classes(),
  };
}

export function AnnouncementsAdmin() {
  const { data } = useData(load, ["announcements", "site", "classes"]);
  const toast = useUi((s) => s.toast);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [deleting, setDeleting] = useState<Announcement | null>(null);

  async function save() {
    if (!draft || !data) return;
    const candidate = {
      id: draft.id ?? "new",
      title: draft.title,
      body: draft.body,
      audience: draft.audience,
      ...(draft.audience === "class" ? { classId: draft.classId } : {}),
      published: draft.published,
      date: draft.date ? fromLocalInput(draft.date) : "",
      author: "School office",
    };
    const result = validate(announcementSchema, candidate);
    if (!result.ok) return setErrors(result.errors);
    const saved = await repos().announcements.save(
      draft.id ? candidate : { ...candidate, id: undefined },
    );
    if (draft.strip && draft.audience === "public")
      await repos().content.saveSite({
        ...data.site,
        stripEnabled: true,
        stripText: saved.title,
        stripLink: "/news",
      });
    toast(draft.id ? "Announcement updated" : "Announcement created");
    setDraft(null);
    setErrors({});
  }

  return (
    <>
      <PageTitle
        title="Announcements"
        intro="Public notices appear on the website. The rest go to portal feeds by audience."
        action={
          <button
            type="button"
            className="app-btn app-btn-primary"
            data-testid="new-announcement"
            onClick={() => {
              setErrors({});
              setDraft({
                title: "",
                body: "",
                audience: "public",
                classId: "7B",
                published: true,
                date: toLocalInput(new Date().toISOString()),
                strip: false,
              });
            }}
          >
            <Plus aria-hidden className="size-4" /> New announcement
          </button>
        }
      />
      {!data ? (
        <Skeleton lines={6} />
      ) : data.items.length === 0 ? (
        <Empty>No announcements yet.</Empty>
      ) : (
        <ul
          className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white/80"
          data-testid="announcements-admin"
        >
          {[...data.items]
            .sort((a, b) => b.date.localeCompare(a.date))
            .map((a) => (
              <li
                key={a.id}
                className="flex flex-wrap items-center gap-3 px-4 py-3.5"
                data-row={a.title}
              >
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{a.title}</span>
                  <span className="block text-xs text-muted">
                    {formatShortDate(a.date)} ·{" "}
                    {a.audience === "class" ? `Class ${a.classId}` : a.audience}
                    {data.site.stripEnabled && data.site.stripText === a.title
                      ? " · Home strip"
                      : ""}
                  </span>
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${a.published ? "bg-[#0b6660]/10 text-[#0b6660]" : "bg-ink/5 text-muted"}`}
                >
                  {a.published ? "Published" : "Unpublished"}
                </span>
                <span className="flex gap-1.5">
                  <button
                    type="button"
                    className="app-btn app-btn-quiet px-3"
                    aria-label={`${a.published ? "Unpublish" : "Publish"} ${a.title}`}
                    onClick={async () => {
                      await repos().announcements.setPublished(a.id, !a.published);
                      toast(a.published ? "Unpublished" : "Published");
                    }}
                  >
                    {a.published ? (
                      <EyeOff aria-hidden className="size-4" />
                    ) : (
                      <Eye aria-hidden className="size-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    className="app-btn app-btn-quiet px-3"
                    aria-label={`Edit ${a.title}`}
                    onClick={() => {
                      setErrors({});
                      setDraft({
                        id: a.id,
                        title: a.title,
                        body: a.body,
                        audience: a.audience,
                        classId: a.classId ?? "7B",
                        published: a.published,
                        date: toLocalInput(a.date),
                        strip: data.site.stripText === a.title,
                      });
                    }}
                  >
                    <Pencil aria-hidden className="size-4" />
                  </button>
                  <button
                    type="button"
                    className="app-btn app-btn-quiet px-3"
                    aria-label={`Delete ${a.title}`}
                    onClick={() => setDeleting(a)}
                  >
                    <Trash2 aria-hidden className="size-4" />
                  </button>
                </span>
              </li>
            ))}
        </ul>
      )}
      <Drawer
        open={!!draft}
        title={draft?.id ? "Edit announcement" : "New announcement"}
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
              data-testid="save-announcement"
            >
              Save
            </button>
          </>
        }
      >
        {draft && data && (
          <div className="space-y-4">
            <AppField id="an-title" label="Title" error={errors.title}>
              <input
                id="an-title"
                className="app-input"
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
              />
            </AppField>
            <AppField id="an-body" label="Message" error={errors.body}>
              <textarea
                id="an-body"
                rows={5}
                className="app-input"
                value={draft.body}
                onChange={(e) => setDraft({ ...draft, body: e.target.value })}
              />
            </AppField>
            <AppField id="an-audience" label="Audience">
              <select
                id="an-audience"
                className="app-input"
                value={draft.audience}
                onChange={(e) => setDraft({ ...draft, audience: e.target.value as Audience })}
              >
                {AUDIENCES.map((a) => (
                  <option key={a.value} value={a.value}>
                    {a.label}
                  </option>
                ))}
              </select>
            </AppField>
            {draft.audience === "class" && (
              <AppField id="an-class" label="Class">
                <select
                  id="an-class"
                  className="app-input"
                  value={draft.classId}
                  onChange={(e) => setDraft({ ...draft, classId: e.target.value })}
                >
                  {data.classes.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </AppField>
            )}
            <AppField
              id="an-date"
              label="Publish date (Dhaka)"
              error={errors.date}
              help="Notices dated in the future stay hidden until then."
            >
              <input
                id="an-date"
                type="datetime-local"
                className="app-input"
                value={draft.date}
                onChange={(e) => setDraft({ ...draft, date: e.target.value })}
              />
            </AppField>
            <label className="flex items-center gap-3 text-sm">
              <input
                type="checkbox"
                className="size-5 accent-[var(--academic-blue)]"
                checked={draft.published}
                onChange={(e) => setDraft({ ...draft, published: e.target.checked })}
              />{" "}
              Published
            </label>
            {draft.audience === "public" && (
              <label className="flex items-center gap-3 text-sm">
                <input
                  type="checkbox"
                  className="size-5 accent-[var(--academic-blue)]"
                  checked={draft.strip}
                  onChange={(e) => setDraft({ ...draft, strip: e.target.checked })}
                />{" "}
                Show the title in the home announcement strip
              </label>
            )}
          </div>
        )}
      </Drawer>
      <ConfirmDialog
        open={!!deleting}
        title="Delete this announcement?"
        text={`"${deleting?.title ?? ""}" will disappear from the website and every portal.`}
        onCancel={() => setDeleting(null)}
        onConfirm={async () => {
          if (deleting) await repos().announcements.remove(deleting.id);
          toast("Announcement deleted");
          setDeleting(null);
        }}
      />
    </>
  );
}
