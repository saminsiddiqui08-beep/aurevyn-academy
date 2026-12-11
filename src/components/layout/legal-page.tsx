import { Eyebrow } from "@/components/ui/eyebrow";
import { t } from "@/i18n/en";

export function LegalPage({
  title,
  updated,
  body,
}: {
  title: string;
  updated: string;
  body: readonly { h: string; p: string }[];
}) {
  return (
    <section
      data-section-tone="chalk"
      className="bg-surface pt-[calc(var(--header-h)+var(--safe-top)+3rem)] pb-24"
    >
      <div className="wrap grid-12 gap-y-10">
        <div className="col-span-12 lg:col-span-4">
          <Eyebrow tone="teal">{updated.toUpperCase()}</Eyebrow>
          <h1 className="display mt-5 text-display-xl">{title}</h1>
        </div>
        <div className="col-span-12 max-w-2xl lg:col-span-7 lg:col-start-6">
          {body.map((block) => (
            <div key={block.h} className="border-t border-line py-7">
              <h2 className="text-[1.2rem] font-medium">{block.h}</h2>
              <p className="mt-2 text-muted">{block.p}</p>
            </div>
          ))}
          <p className="border-t border-line pt-7 text-sm text-muted">{t.brand.disclosure}</p>
        </div>
      </div>
    </section>
  );
}
