import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { Photo } from "@/components/ui/photo";
import { formatDate, formatTime } from "@/domain/dates";
import type { SchoolEvent } from "@/domain/schemas";

export function EventCard({ event }: { event: SchoolEvent }) {
  return (
    <article className="card-lift group relative flex flex-col">
      {event.image ? (
        <Photo
          name={event.image}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
          frame="round"
          className="aspect-[3/2]"
          imgClassName="card-img"
        />
      ) : (
        <div className="contour-bg relative flex aspect-[3/2] items-end rounded-[22px] bg-sunk p-6">
          <CalendarDays aria-hidden className="size-8 text-teal" />
        </div>
      )}
      <div className="eyebrow mt-5 flex items-center gap-3 text-muted">
        <span className="text-teal-text">Event · {event.category}</span>
        <span aria-hidden>·</span>
        <time dateTime={event.start}>{formatDate(event.start)}</time>
      </div>
      <span aria-hidden className="card-line mt-3 block h-px bg-teal" />
      <h3 className="display mt-3 text-[1.6rem] leading-[1.1]">
        <Link href={`/events/${event.slug}`} className="after:absolute after:inset-0">
          {event.title}
        </Link>
        <ArrowUpRight aria-hidden className="card-arrow ml-1 inline size-5 text-teal" />
      </h3>
      <p className="mt-3 text-muted">{event.summary}</p>
      <p className="eyebrow tabular mt-4 text-muted">
        {formatTime(event.start)} to {formatTime(event.end)} · {event.location}
      </p>
    </article>
  );
}
