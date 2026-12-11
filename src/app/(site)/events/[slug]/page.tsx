import type { Metadata } from "next";
import { buildEvents } from "@/data/seed/events";
import { image } from "@/data/images";
import { EventDetail } from "@/features/news/event-detail";

export function generateStaticParams() {
  return buildEvents(new Date())
    .filter((e) => e.audience === "public")
    .map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = buildEvents(new Date()).find((e) => e.slug === slug);
  if (!event) return { title: "Event" };
  return {
    title: event.title,
    description: event.summary,
    openGraph: { images: event.image ? [{ url: image(event.image).src }] : ["/og/events"] },
  };
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = buildEvents(new Date()).find((e) => e.slug === slug && e.audience === "public");
  return <EventDetail slug={slug} fallback={event ?? null} />;
}
