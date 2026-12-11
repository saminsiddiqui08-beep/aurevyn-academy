"use client";

import { Pathway } from "@/features/home/pathway";
import { useData } from "@/data/use-data";
import type { LearningStage } from "@/domain/schemas";

export function LivePathway({ fallback }: { fallback: LearningStage[] }) {
  const { data } = useData((r) => r.content.stages(), ["stages"], [], { lazy: true });
  return <Pathway stages={data ?? fallback} />;
}
