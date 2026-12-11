"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { StoryCard, EventRow } from "@/features/news/cards";
import { useData } from "@/data/use-data";
import { upcomingEvents } from "@/domain/metrics";
import { visibleEvents } from "@/domain/visibility";
import type { SchoolEvent, SiteContent, Story } from "@/domain/schemas";
import { t } from "@/i18n/en";

type Props = { stories: Story[]; events: SchoolEvent[]; site: SiteContent };

function pickStories(stories: Story[], site: SiteContent) {
  const featured = site.featuredStoryIds
    .map((id) => stories.find((s) => s.id === id))
    .filter(Boolean) as Story[];
  const rest = [...stories]
    .sort((a, b) => b.date.localeCompare(a.date))
    .filter((s) => !featured.includes(s));
  return [...featured, ...rest].slice(0, 3);
}

export function NewsPreview(fallback: Props) {
  const { data } = useData(
    async (r) => ({
      stories: await r.content.stories(),
      events: await r.events.all(),
      site: await r.content.site(),
    }),
    ["stories", "events", "site"],
    [],
    { lazy: true },
  );
  const source = data ?? fallback;
  const stories = pickStories(source.stories, source.site);
  const events = upcomingEvents(visibleEvents(source.events, { kind: "public" }), new Date(), 4);
  const n = t.home.news;

  return (
    <section
      data-cv
      data-section-tone="chalk"
      aria-labelledby="news-title"
      className="relative bg-surface py-24 lg:py-32"
    >
      <div className="wrap">
        <Eyebrow tone="teal">{n.eyebrow}</Eyebrow>
        <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
          <h2 id="news-title" className="display max-w-2xl text-display-lg">
            {n.title}
          </h2>
          <Link href="/news" className="btn btn-secondary">
            <span className="btn-label">{n.allNews}</span>
            <ArrowRight aria-hidden className="btn-arrow size-4" />
          </Link>
        </div>
        <div className="mt-14 grid gap-x-8 gap-y-14 lg:grid-cols-12">
          <div
            className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:col-span-8"
            data-testid="home-stories"
          >
            {stories[0] && (
              <div className="sm:col-span-2">
                <StoryCard story={stories[0]} large />
              </div>
            )}
            {stories.slice(1).map((story) => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
          <aside
            className="lg:col-span-4"
            aria-labelledby="upcoming-title"
            data-testid="home-events"
          >
            <div className="lg:sticky lg:top-28">
              <h3 id="upcoming-title" className="eyebrow text-muted">
                {n.upcoming}
              </h3>
              <div className="mt-4 border-b border-line">
                {events.map((event) => (
                  <EventRow key={event.id} event={event} />
                ))}
              </div>
              <Link href="/events" className="btn btn-secondary mt-6">
                <span className="btn-label">{n.allEvents}</span>
                <ArrowRight aria-hidden className="btn-arrow size-4" />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
