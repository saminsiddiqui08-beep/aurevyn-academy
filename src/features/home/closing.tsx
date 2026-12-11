import { Photo } from "@/components/ui/photo";
import { ButtonLink } from "@/components/ui/button";
import { t } from "@/i18n/en";

export function Closing() {
  const c = t.home.closing;
  return (
    <section
      data-section-tone="ink"
      aria-labelledby="closing-title"
      className="closing relative isolate flex min-h-[88svh] items-end overflow-hidden bg-ink text-chalk"
    >
      <Photo name="monsoon-courtyard" sizes="100vw" className="!absolute inset-0" />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(0deg,rgb(10_18_32/0.88)_0%,rgb(10_18_32/0.3)_55%,rgb(10_18_32/0.25)_100%)]"
      />
      <div className="wrap relative pb-16 lg:pb-24">
        <h2 id="closing-title" className="display text-display-xl">
          {c.title}
          <br />
          <em className="gradient-word">{c.italic}</em>
        </h2>
        <p className="mt-6 max-w-lg text-lead text-chalk/85">{c.text}</p>
        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
          <ButtonLink href="/contact#visit" kind="light">
            {c.visit}
          </ButtonLink>
          <ButtonLink href="/contact" kind="ghost">
            {c.contact}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
