"use client";

import Link from "next/link";
import { ArrowLeft, Clock, MapPin } from "lucide-react";
import { Photo } from "@/components/ui/photo";
import { Eyebrow } from "@/components/ui/eyebrow";
import { IcsButton } from "./ics-button";
import { ShareActions } from "./share-actions";
import { useData } from "@/data/use-data";
import { formatDate, formatTime, isUpcoming } from "@/domain/dates";
import type { SchoolEvent } from "@/domain/schemas";
import { t } from "@/i18n/en";

export function EventDetail({ slug, fallback }: { slug: string; fallback: SchoolEvent | null }) {
  const { data, loading } = useData((r) => r.events.bySlug(slug), ["events"], [slug], {
    lazy: true,
  });
  const event =
    data && data.published && data.audience === "public" ? data : loading ? fallback : null;
  const e = t.pages.events;

  return (
    <article
      data-section-tone="chalk"
      className="bg-surface pt-[calc(var(--header-h)+var(--safe-top)+2.5rem)] pb-24"
    >
      <div className="wrap">
        <Link href="/events" className="btn btn-secondary">
          <ArrowLeft aria-hidden className="size-4" />
          <span className="btn-label">All events</span>
        </Link>
        {!event ? (
          <div className="py-24">
            {loading ? (
              <p className="text-muted">{t.common.loading}</p>
            ) : (
              <>
                <h1 className="display text-display-md">{e.notFound}</h1>
                <Link href="/events" className="text-link mt-6 inline-block">
                  See all events
                </Link>
              </>
            )}
          </div>
        ) : (
          <div className="grid-12 mt-10 gap-y-10">
            <div className="col-span-12 lg:col-span-6">
              <Eyebrow tone="teal">{`${event.category.toUpperCase()} · ${isUpcoming(event) ? "UPCOMING" : "PAST EVENT"}`}</Eyebrow>
              <h1 className="display mt-5 text-display-lg">{event.title}</h1>
              <p className="mt-5 text-lead text-muted">{event.summary}</p>
              <dl className="mt-8 space-y-3 border-y border-line py-5">
                <div className="flex items-center gap-3">
                  <dt className="sr-only">{e.when}</dt>
                  <Clock aria-hidden className="size-4 text-teal" />
                  <dd>
                    {formatDate(event.start, { weekday: "long" })},{" "}
                    <span className="tabular">
                      {formatTime(event.start)} to {formatTime(event.end)}
                    </span>
                  </dd>
                </div>
                <div className="flex items-center gap-3">
                  <dt className="sr-only">{e.where}</dt>
                  <MapPin aria-hidden className="size-4 text-teal" />
                  <dd>{event.location}, AUREVYN Academy (concept)</dd>
                </div>
              </dl>
              {event.body && <p className="mt-6 max-w-xl">{event.body}</p>}
              <div className="mt-8 flex flex-wrap gap-2">
                {isUpcoming(event) && <IcsButton event={event} />}
                <ShareActions title={event.title} />
              </div>
            </div>
            <div className="col-span-12 lg:col-span-5 lg:col-start-8">
              {event.image ? (
                <Photo
                  name={event.image}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  frame="arch"
                  className="aspect-[4/5]"
                  preload
                />
              ) : (
                <div className="contour-bg arch aspect-[4/5] bg-sunk" />
              )}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
