import { Eyebrow } from "@/components/ui/eyebrow";

export function AdmissionsRoute({
  title,
  steps,
}: {
  title: string;
  steps: readonly { title: string; text: string }[];
}) {
  return (
    <section
      data-section-tone="ink"
      data-tone="ink"
      className="admissions-route relative isolate overflow-hidden py-24 lg:py-32"
      aria-labelledby="route-title"
    >
      <div aria-hidden className="ink-wash-frame">
        <div className="ink-wash" data-pause-offscreen />
      </div>
      <div className="wrap relative">
        <Eyebrow tone="teal">EIGHT STEPS</Eyebrow>
        <h2 id="route-title" className="display mt-5 text-display-lg">
          {title}
        </h2>
        <ol className="route-list relative mt-14 grid gap-x-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li
              key={step.title}
              data-route-step={index}
              className="route-step relative border-t border-line py-7 pr-4"
            >
              <span
                aria-hidden
                data-route-fill
                className="route-fill absolute -top-px left-0 h-[2px] w-full origin-left bg-teal"
              />
              <span
                aria-hidden
                className="route-node absolute -top-[6px] left-0 size-[11px] rounded-full border-2 border-teal bg-[var(--surface)]"
              />
              <p className="eyebrow text-[#f0b252]">STEP {String(index + 1).padStart(2, "0")}</p>
              <h3 className="display mt-3 text-[2rem] leading-none">{step.title}</h3>
              <p className="mt-3 text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
