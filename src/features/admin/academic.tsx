"use client";

import { useEffect, useState } from "react";
import { PageTitle } from "./admin-shell";
import { Card, Skeleton } from "@/components/app/bits";
import { Tabs } from "@/components/app/tabs";
import { useData } from "@/data/use-data";
import { repos, type Repos } from "@/data/repos";
import type { Leader, LearningStage } from "@/domain/schemas";
import { useUi } from "@/stores/ui";

async function load(r: Repos) {
  return { stages: await r.content.stages(), leaders: await r.content.leaders() };
}

function StageEditor({ stage }: { stage: LearningStage }) {
  const toast = useUi((s) => s.toast);
  const [draft, setDraft] = useState(stage);
  useEffect(() => setDraft(stage), [stage]);
  const lines = (value: string) =>
    value
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
  return (
    <form
      className="space-y-4"
      onSubmit={async (e) => {
        e.preventDefault();
        await repos().content.saveStage(draft);
        toast(`${draft.name} page updated`);
      }}
      data-testid={`stage-editor-${stage.id}`}
    >
      <label className="block">
        <span className="app-label">Headline</span>
        <input
          className="app-input"
          value={draft.headline}
          onChange={(e) => setDraft({ ...draft, headline: e.target.value })}
        />
      </label>
      <label className="block">
        <span className="app-label">Summary</span>
        <input
          className="app-input"
          value={draft.summary}
          onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
          data-testid="stage-summary"
        />
      </label>
      <label className="block">
        <span className="app-label">Introduction</span>
        <textarea
          className="app-input"
          rows={5}
          value={draft.intro}
          onChange={(e) => setDraft({ ...draft, intro: e.target.value })}
          data-testid="stage-intro-input"
        />
      </label>
      <label className="block">
        <span className="app-label">Learning goals (one per line)</span>
        <textarea
          className="app-input"
          rows={5}
          value={draft.goals.join("\n")}
          onChange={(e) => setDraft({ ...draft, goals: lines(e.target.value) })}
        />
      </label>
      <label className="block">
        <span className="app-label">How we teach</span>
        <textarea
          className="app-input"
          rows={4}
          value={draft.howWeTeach}
          onChange={(e) => setDraft({ ...draft, howWeTeach: e.target.value })}
        />
      </label>
      <fieldset className="space-y-3">
        <legend className="app-label">Example experiences</legend>
        {draft.experiences.map((exp, i) => (
          <div key={i} className="grid gap-2 rounded-xl border border-line p-3">
            <input
              className="app-input"
              aria-label={`Experience ${i + 1} title`}
              value={exp.title}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  experiences: draft.experiences.map((x, j) =>
                    j === i ? { ...x, title: e.target.value } : x,
                  ),
                })
              }
            />
            <textarea
              className="app-input"
              rows={2}
              aria-label={`Experience ${i + 1} text`}
              value={exp.text}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  experiences: draft.experiences.map((x, j) =>
                    j === i ? { ...x, text: e.target.value } : x,
                  ),
                })
              }
            />
          </div>
        ))}
      </fieldset>
      <button type="submit" className="app-btn app-btn-primary" data-testid="save-stage">
        Save {draft.name}
      </button>
    </form>
  );
}

function LeaderEditor({ leader }: { leader: Leader }) {
  const toast = useUi((s) => s.toast);
  const [draft, setDraft] = useState(leader);
  useEffect(() => setDraft(leader), [leader]);
  return (
    <form
      className="space-y-3 rounded-xl border border-line p-4"
      onSubmit={async (e) => {
        e.preventDefault();
        await repos().content.saveLeader(draft);
        toast(`${draft.name}'s profile updated`);
      }}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="app-label">Name</span>
          <input
            className="app-input"
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
          />
        </label>
        <label className="block">
          <span className="app-label">Role</span>
          <input
            className="app-input"
            value={draft.role}
            onChange={(e) => setDraft({ ...draft, role: e.target.value })}
          />
        </label>
      </div>
      <label className="block">
        <span className="app-label">Short biography</span>
        <textarea
          className="app-input"
          rows={3}
          value={draft.bio}
          onChange={(e) => setDraft({ ...draft, bio: e.target.value })}
        />
      </label>
      <button type="submit" className="app-btn app-btn-quiet">
        Save profile
      </button>
    </form>
  );
}

export function AcademicAdmin() {
  const { data } = useData(load, ["stages", "leaders"]);
  const [stageId, setStageId] = useState<LearningStage["id"]>("early-years");
  if (!data)
    return (
      <>
        <PageTitle title="Academic" />
        <Skeleton lines={8} />
      </>
    );
  const stage = data.stages.find((s) => s.id === stageId)!;
  return (
    <>
      <PageTitle
        title="Academic"
        intro="Stage descriptions here feed the public stage pages and the Pathway on the home page."
      />
      <Card title="Learning stages">
        <Tabs
          label="Choose a stage"
          value={stageId}
          onChange={setStageId}
          options={data.stages.map((s) => ({ value: s.id, label: s.name }))}
        />
        <div className="mt-5">
          <StageEditor key={stage.id} stage={stage} />
        </div>
      </Card>
      <Card title="Leadership profiles (illustrative)" className="mt-6">
        <div className="space-y-4">
          {data.leaders.map((l) => (
            <LeaderEditor key={l.id} leader={l} />
          ))}
        </div>
      </Card>
    </>
  );
}
