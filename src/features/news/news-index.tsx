"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { StoryCard } from "./cards";
import { EventCard } from "./event-card";
import { useData } from "@/data/use-data";
import { visibleEvents } from "@/domain/visibility";
import type { SchoolEvent, Story } from "@/domain/schemas";
import { t } from "@/i18n/en";

type Item =
  | { kind: "story"; date: string; story: Story }
  | { kind: "event"; date: string; event: SchoolEvent };

export function NewsIndex({
  stories: fallbackStories,
  events: fallbackEvents,
}: {
  stories: Story[];
  events: SchoolEvent[];
}) {
  const n = t.pages.news;
  const { data } = useData(
    async (r) => ({ stories: await r.content.stories(), events: await r.events.all() }),
    ["stories", "events"],
    [],
    { lazy: true },
  );
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const stories = data?.stories ?? fallbackStories;
  const events = visibleEvents(data?.events ?? fallbackEvents, { kind: "public" });

  const items = useMemo(() => {
    const list: Item[] = [
      ...stories.map((story) => ({ kind: "story" as const, date: story.date, story })),
      ...events.map((event) => ({ kind: "event" as const, date: event.start, event })),
    ];
    const q = query.trim().toLowerCase();
    return list
      .filter((item) => {
        if (filter === "All") return true;
        if (filter === "Events") return item.kind === "event";
        return item.kind === "story" && item.story.category === filter;
      })
      .filter((item) => {
        if (!q) return true;
        const text =
          item.kind === "story"
            ? `${item.story.title} ${item.story.excerpt}`
            : `${item.event.title} ${item.event.summary}`;
        return text.toLowerCase().includes(q);
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [stories, events, filter, query]);

  return (
    <div>
      <div className="flex flex-col gap-5 border-b border-line pb-8 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {n.filters.map((name) => (
            <button
              key={name}
              type="button"
              className="chip"
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
            >
              {name}
            </button>
          ))}
        </div>
        <label className="relative block lg:w-80">
          <span className="sr-only">{n.search}</span>
          <Search
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={n.search}
            className="field-input pl-10"
          />
        </label>
      </div>
      <p className="sr-only" aria-live="polite">
        {items.length} results
      </p>
      {items.length === 0 ? (
        <p className="py-20 text-center text-lead text-muted">{n.empty}</p>
      ) : (
        <ul
          className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
          data-testid="news-list"
        >
          {items.map((item) => (
            <li key={item.kind === "story" ? item.story.id : item.event.id}>
              {item.kind === "story" ? (
                <StoryCard story={item.story} />
              ) : (
                <EventCard event={item.event} />
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
