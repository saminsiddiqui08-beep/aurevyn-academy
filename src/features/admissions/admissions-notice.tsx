"use client";

import { useData } from "@/data/use-data";

export function AdmissionsNotice({ fallback }: { fallback: string }) {
  const { data } = useData(async (r) => (await r.content.site()).admissionsNotice, ["site"], [], {
    lazy: true,
  });
  const text = data ?? fallback;
  if (!text) return null;
  return (
    <p
      className="mt-6 flex gap-3 rounded-2xl border border-line-strong bg-raised p-4 text-[0.98rem]"
      data-testid="admissions-notice"
    >
      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-marigold" />
      {text}
    </p>
  );
}
