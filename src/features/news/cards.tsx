import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/ui/photo";
import { formatDate, formatShortDate, formatTime } from "@/domain/dates";
import type { SchoolEvent, Story } from "@/domain/schemas";
import { t } from "@/i18n/en";

export function StoryCard({ story, large = false }: { story: Story; large?: boolean }) {
  return (
    <article className="card-lift group relative flex flex-col">
      <Photo
        name={story.image}
        sizes={
          large
            ? "(min-width: 1024px) 50vw, 100vw"
            : "(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
        }
        frame="round"
        className={large ? "aspect-[4/3]" : "aspect-[3/2]"}
        imgClassName="card-img"
      />
      <div className="eyebrow mt-5 flex items-center gap-3 text-muted">
        <span className="text-teal-text">{story.category}</span>
        <span aria-hidden>·</span>
        <time dateTime={story.date}>{formatDate(story.date)}</time>
      </div>
      <span aria-hidden className="card-line mt-3 block h-px bg-teal" />
      <h3 className={`display mt-3 ${large ? "text-display-sm" : "text-[1.6rem] leading-[1.1]"}`}>
        <Link href={`/news/${story.slug}`} className="after:absolute after:inset-0">
          {story.title}
        </Link>
        <ArrowUpRight
          aria-hidden
          className="card-arrow ml-1 inline size-5 align-baseline text-teal"
        />
      </h3>
      <p className="mt-3 text-muted">{story.excerpt}</p>
      <p className="eyebrow mt-4 text-muted">{t.common.minutes(story.readMinutes)}</p>
    </article>
  );
}

export function EventRow({ event }: { event: SchoolEvent }) {
  const start = new Date(event.start);
  return (
    <article className="card-lift group relative grid grid-cols-[4.5rem_1fr_auto] items-start gap-4 border-t border-line py-5 sm:grid-cols-[6rem_1fr_auto]">
      <div className="leading-none">
        <p className="display tabular text-[2.4rem]">
          {new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dhaka", day: "2-digit" }).format(
            start,
          )}
        </p>
        <p className="eyebrow mt-1 text-muted">
          {new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dhaka", month: "short" }).format(
            start,
          )}
        </p>
      </div>
      <div>
        <p className="eyebrow text-teal-text">{event.category}</p>
        <h3 className="mt-1 text-[1.15rem] font-medium">
          <Link href={`/events/${event.slug}`} className="after:absolute after:inset-0">
            {event.title}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-muted">
          <span className="tabular">
            {formatTime(event.start)} to {formatTime(event.end)}
          </span>{" "}
          · {event.location}
        </p>
      </div>
      <ArrowUpRight aria-hidden className="card-arrow mt-1 size-5 text-teal" />
    </article>
  );
}

export function shortDate(iso: string) {
  return formatShortDate(iso);
}
