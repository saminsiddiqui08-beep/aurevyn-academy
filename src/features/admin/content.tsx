"use client";

import { useEffect, useState } from "react";
import { PageTitle } from "./admin-shell";
import { Card, Skeleton } from "@/components/app/bits";
import { useData } from "@/data/use-data";
import { repos, type Repos } from "@/data/repos";
import type { SiteContent } from "@/domain/schemas";
import { useUi } from "@/stores/ui";

async function load(r: Repos) {
  return { site: await r.content.site(), stories: await r.content.stories() };
}

export function ContentAdmin() {
  const { data } = useData(load, ["site", "stories"]);
  const toast = useUi((s) => s.toast);
  const [draft, setDraft] = useState<SiteContent | null>(null);
  useEffect(() => {
    if (data) setDraft(data.site);
  }, [data]);
  if (!data || !draft)
    return (
      <>
        <PageTitle title="Site content" />
        <Skeleton lines={8} />
      </>
    );

  async function save(next: SiteContent, message: string) {
    await repos().content.saveSite(next);
    toast(message);
  }

  return (
    <>
      <PageTitle
        title="Site content"
        intro="Changes appear on the public site in this browser straight away."
      />
      <div className="space-y-6">
        <Card title="Home announcement strip">
          <div className="space-y-3">
            <label className="flex items-center gap-3 text-sm">
              <input
                type="checkbox"
                className="size-5 accent-[var(--academic-blue)]"
                checked={draft.stripEnabled}
                onChange={(e) => setDraft({ ...draft, stripEnabled: e.target.checked })}
              />{" "}
              Show the strip
            </label>
            <label className="block">
              <span className="app-label">Text</span>
              <input
                className="app-input"
                maxLength={160}
                value={draft.stripText}
                onChange={(e) => setDraft({ ...draft, stripText: e.target.value })}
                data-testid="strip-text"
              />
            </label>
            <label className="block">
              <span className="app-label">Link</span>
              <input
                className="app-input"
                value={draft.stripLink}
                onChange={(e) => setDraft({ ...draft, stripLink: e.target.value })}
              />
            </label>
            <button
              type="button"
              className="app-btn app-btn-primary"
              onClick={() => save(draft, "Announcement strip saved")}
              data-testid="save-strip"
            >
              Save strip
            </button>
          </div>
        </Card>
        <Card title="Featured stories on the home page">
          <p className="mb-3 text-sm text-muted">Choose up to three, in order of importance.</p>
          <ul className="space-y-2">
            {data.stories.map((story) => {
              const checked = draft.featuredStoryIds.includes(story.id);
              const full = draft.featuredStoryIds.length >= 3 && !checked;
              return (
                <li key={story.id}>
                  <label
                    className={`flex items-center gap-3 rounded-xl border border-line bg-white/70 px-3 py-2.5 text-sm ${full ? "opacity-50" : ""}`}
                  >
                    <input
                      type="checkbox"
                      className="size-5 accent-[var(--academic-blue)]"
                      checked={checked}
                      disabled={full}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          featuredStoryIds: e.target.checked
                            ? [...draft.featuredStoryIds, story.id]
                            : draft.featuredStoryIds.filter((id) => id !== story.id),
                        })
                      }
                    />
                    <span className="flex-1">{story.title}</span>
                    {checked && (
                      <span className="text-xs text-muted">
                        #{draft.featuredStoryIds.indexOf(story.id) + 1}
                      </span>
                    )}
                  </label>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            className="app-btn app-btn-primary mt-4"
            onClick={() => save(draft, "Featured stories saved")}
          >
            Save featured stories
          </button>
        </Card>
        <Card title="Admissions notice">
          <label className="block">
            <span className="app-label">Shown on the Admissions page</span>
            <textarea
              className="app-input"
              rows={3}
              maxLength={400}
              value={draft.admissionsNotice}
              onChange={(e) => setDraft({ ...draft, admissionsNotice: e.target.value })}
              data-testid="admissions-notice-input"
            />
          </label>
          <button
            type="button"
            className="app-btn app-btn-primary mt-3"
            onClick={() => save(draft, "Admissions notice saved")}
          >
            Save notice
          </button>
        </Card>
      </div>
    </>
  );
}
