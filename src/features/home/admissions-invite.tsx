import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { t } from "@/i18n/en";

export function AdmissionsInvite() {
  const a = t.home.admissions;
  return (
    <section
      data-cv
      data-section-tone="sand"
      data-tone="sand"
      aria-labelledby="invite-title"
      className="relative overflow-hidden py-24 lg:py-32"
    >
      <div className="wrap grid-12 gap-y-12">
        <div className="col-span-12 lg:col-span-6">
          <Eyebrow tone="teal">{a.eyebrow}</Eyebrow>
          <h2 id="invite-title" className="display mt-5 text-display-lg">
            {a.title}
          </h2>
          <p className="mt-5 max-w-md text-lead text-muted">{a.text}</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
            <ButtonLink href="/contact#visit">{a.visit}</ButtonLink>
            <ButtonLink href="/admissions#enquire" kind="secondary">
              {a.enquire}
            </ButtonLink>
            <ButtonLink href="/admissions/apply" kind="secondary">
              {a.apply}
            </ButtonLink>
          </div>
        </div>
        <div className="col-span-12 self-center lg:col-span-6">
          <ol
            className="invite-route relative flex justify-between gap-2"
            aria-label="Admissions route summary"
          >
            <span aria-hidden className="absolute top-[11px] right-3 left-3 h-px bg-teal/50" />
            {a.route.map((step, index) => (
              <li key={step} className="relative flex flex-col items-center gap-3 text-center">
                <span
                  aria-hidden
                  className={`relative z-10 size-[22px] rounded-full border-2 border-teal ${index === 0 ? "bg-teal" : "bg-surface"}`}
                />
                <span className="eyebrow text-muted">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-sm font-medium sm:text-base">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
