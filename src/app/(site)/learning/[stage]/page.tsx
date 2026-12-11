import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { seedStages } from "@/data/seed/stages";
import { image } from "@/data/images";
import { LiveStage } from "@/features/learning/live-stage";

export const dynamicParams = false;

export function generateStaticParams() {
  return seedStages.map((stage) => ({ stage: stage.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ stage: string }>;
}): Promise<Metadata> {
  const { stage: slug } = await params;
  const stage = seedStages.find((s) => s.slug === slug);
  if (!stage) return {};
  const img = image(stage.image);
  return {
    title: `${stage.name} · ${stage.ages}`,
    description: `${stage.summary} ${stage.gradeRange} at AUREVYN Academy, a concept school in Dhaka.`,
    openGraph: { images: [{ url: img.src, width: img.width, height: img.height, alt: img.alt }] },
  };
}

export default async function StagePage({ params }: { params: Promise<{ stage: string }> }) {
  const { stage: slug } = await params;
  const stage = seedStages.find((s) => s.slug === slug);
  if (!stage) notFound();
  return <LiveStage fallback={stage} />;
}
