import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Photo } from "@/components/ui/photo";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ShareActions } from "@/features/news/share-actions";
import { StoryCard } from "@/features/news/cards";
import { buildStories } from "@/data/seed/stories";
import { image } from "@/data/images";
import { formatDate } from "@/domain/dates";
import { t } from "@/i18n/en";

export const dynamicParams = false;

export function generateStaticParams() {
  return buildStories(new Date()).map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = buildStories(new Date()).find((s) => s.slug === slug);
  if (!story) return {};
  const img = image(story.image);
  return {
    title: story.title,
    description: story.excerpt,
    openGraph: {
      type: "article",
      images: [{ url: img.src, width: img.width, height: img.height, alt: img.alt }],
    },
  };
}

export default async function StoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const stories = buildStories(new Date());
  const story = stories.find((s) => s.slug === slug);
  if (!story) notFound();
  const related = stories
    .filter((s) => s.id !== story.id && s.category === story.category)
    .concat(stories.filter((s) => s.id !== story.id && s.category !== story.category))
    .slice(0, 3);

  return (
    <article>
      <header
        data-section-tone="chalk"
        className="bg-surface pt-[calc(var(--header-h)+var(--safe-top)+2.5rem)]"
      >
        <div className="wrap">
          <Link href="/news" className="btn btn-secondary">
            <ArrowLeft aria-hidden className="size-4" />
            <span className="btn-label">{t.nav.news}</span>
          </Link>
          <div className="mx-auto mt-10 max-w-4xl text-center">
            <Eyebrow tone="teal" className="justify-center">
              {story.category.toUpperCase()} · {formatDate(story.date).toUpperCase()}
            </Eyebrow>
            <h1 className="display mt-6 text-display-lg">{story.title}</h1>
            <p className="mx-auto mt-6 max-w-2xl text-lead text-muted">{story.excerpt}</p>
            <p className="eyebrow mt-6 text-muted">
              {story.author} · {t.common.minutes(story.readMinutes)}
            </p>
          </div>
        </div>
        <div className="wrap mt-12">
          <Photo
            name={story.image}
            sizes="(min-width: 1440px) 1340px, 100vw"
            preload
            frame="round"
            className="aspect-[16/9]"
          />
        </div>
      </header>
      <section data-section-tone="chalk" className="bg-surface py-16 lg:py-24">
        <div className="wrap grid-12 gap-y-10">
          <aside className="col-span-12 lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow mb-3 text-muted">{t.common.share}</p>
              <ShareActions title={story.title} />
            </div>
          </aside>
          <div className="prose-site col-span-12 max-w-[40rem] text-[1.14rem] leading-[1.75] lg:col-span-7 lg:col-start-4">
            {story.body.map((p, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? "first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-[4.2rem] first-letter:leading-[0.8]"
                    : ""
                }
              >
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>
      <section
        data-section-tone="sand"
        data-tone="sand"
        className="py-20 lg:py-28"
        aria-labelledby="related-title"
      >
        <div className="wrap">
          <h2 id="related-title" className="display text-display-md">
            {t.pages.news.related}
          </h2>
          <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((s) => (
              <li key={s.id}>
                <StoryCard story={s} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
