import { t } from "@/i18n/en";

export function ApplyRoute({ current }: { current: number }) {
  const steps = t.pages.apply.steps;
  const progress = (current / (steps.length - 1)) * 100;
  return (
    <nav aria-label="Application progress" className="apply-route">
      <p className="sr-only" aria-live="polite">
        Step {current + 1} of {steps.length}: {steps[current]}
      </p>
      <ol className="relative grid grid-cols-5">
        <span
          aria-hidden
          className="absolute top-[11px] right-[10%] left-[10%] h-px bg-line-strong"
        />
        <span
          aria-hidden
          className="route-progress absolute top-[10px] left-[10%] h-[3px] rounded-full bg-teal"
          style={{ width: `${progress * 0.8}%` }}
        />
        {steps.map((step, index) => {
          const state = index < current ? "done" : index === current ? "current" : "next";
          return (
            <li
              key={step}
              className="relative flex flex-col items-center gap-2 text-center"
              aria-current={state === "current" ? "step" : undefined}
              data-state={state}
            >
              <span
                aria-hidden
                className={`route-dot relative z-10 size-[23px] rounded-full border-2 border-teal ${state === "done" ? "bg-teal" : "bg-surface"}`}
              >
                {state === "current" && (
                  <span className="absolute inset-[4px] rounded-full bg-teal" />
                )}
              </span>
              <span className="eyebrow text-muted">{String(index + 1).padStart(2, "0")}</span>
              <span
                className={`text-xs font-medium sm:text-sm ${state === "next" ? "text-muted" : ""}`}
              >
                {step}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
