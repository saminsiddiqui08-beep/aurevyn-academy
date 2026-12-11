"use client";

import { EventCard } from "./event-card";
import { IcsButton } from "./ics-button";
import { useData } from "@/data/use-data";
import { splitByTime } from "@/domain/dates";
import { visibleEvents } from "@/domain/visibility";
import type { SchoolEvent } from "@/domain/schemas";
import { t } from "@/i18n/en";

export function EventsIndex({ fallback }: { fallback: SchoolEvent[] }) {
  const e = t.pages.events;
  const { data } = useData((r) => r.events.all(), ["events"], [], { lazy: true });
  const { upcoming, past } = splitByTime(visibleEvents(data ?? fallback, { kind: "public" }));
  return (
    <div className="space-y-20">
      <section aria-labelledby="upcoming-heading">
        <h2 id="upcoming-heading" className="eyebrow border-b border-line pb-4 text-muted">
          {e.upcoming} · {upcoming.length}
        </h2>
        {upcoming.length === 0 ? (
          <p className="py-12 text-muted">{e.none}</p>
        ) : (
          <ul
            className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
            data-testid="upcoming-events"
          >
            {upcoming.map((event) => (
              <li key={event.id}>
                <EventCard event={event} />
                <div className="mt-4">
                  <IcsButton event={event} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
      <section aria-labelledby="past-heading">
        <h2 id="past-heading" className="eyebrow border-b border-line pb-4 text-muted">
          {e.past} · {past.length}
        </h2>
        <ul
          className="mt-10 grid gap-x-8 gap-y-14 opacity-90 sm:grid-cols-2 lg:grid-cols-3"
          data-testid="past-events"
        >
          {past.map((event) => (
            <li key={event.id}>
              <EventCard event={event} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
