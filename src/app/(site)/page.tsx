import type { Metadata } from "next";
import { Hero } from "@/features/home/hero/hero";
import { Philosophy } from "@/features/home/philosophy";
import { Difference } from "@/features/home/difference";
import { FieldGuidePreview } from "@/features/home/field-guide-preview";
import { RiverQuestion } from "@/features/home/river";
import { LifeMosaic } from "@/features/home/life-mosaic";
import { AdmissionsInvite } from "@/features/home/admissions-invite";
import { NewsPreview } from "@/features/home/news-preview";
import { Closing } from "@/features/home/closing";
import { LivePathway } from "@/features/learning/live-pathway";
import { buildSeed } from "@/data/seed";
import { t } from "@/i18n/en";

export const metadata: Metadata = {
  title: { absolute: `${t.brand.full} · ${t.brand.tagline}` },
  description:
    "A concept day school in Dhaka for ages 3 to 18. Explore the learning, the campus, school life and a working admissions demo.",
  openGraph: {
    images: [
      {
        url: "/images/hero-morning.jpg",
        width: 1536,
        height: 1024,
        alt: "The AUREVYN courtyard in morning light",
      },
    ],
  },
};

export default function HomePage() {
  const seed = buildSeed(new Date());
  return (
    <>
      <Hero />
      <Philosophy />
      <LivePathway fallback={seed.stages} />
      <Difference />
      <FieldGuidePreview />
      <RiverQuestion />
      <LifeMosaic />
      <AdmissionsInvite />
      <NewsPreview stories={seed.stories} events={seed.events} site={seed.site[0]!} />
      <Closing />
    </>
  );
}
