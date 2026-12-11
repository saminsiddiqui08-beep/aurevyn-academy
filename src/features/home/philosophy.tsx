import { Photo } from "@/components/ui/photo";
import { Eyebrow } from "@/components/ui/eyebrow";
import { t } from "@/i18n/en";

export function Philosophy() {
  const p = t.home.philosophy;
  return (
    <section
      id="philosophy"
      data-section-tone="chalk"
      aria-labelledby="philosophy-title"
      className="philosophy relative z-10 bg-surface py-24 lg:py-36"
    >
      <div className="wrap grid-12 gap-y-14">
        <div className="col-span-12 lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Eyebrow tone="teal">{p.eyebrow}</Eyebrow>
            <h2 id="philosophy-title" className="display mt-5 text-display-lg" data-split>
              {p.title}
            </h2>
            <p className="mt-6 max-w-md text-lead text-muted">{p.intro}</p>
            <figure className="mt-10 hidden lg:block">
              <Photo
                name="field-notebook"
                sizes="(min-width: 1024px) 34vw, 100vw"
                frame="round"
                className="aspect-[3/2]"
              />
              <figcaption className="eyebrow mt-3 text-muted">
                FIELD NOTEBOOK · GRADE 2 LEAF STUDY
              </figcaption>
            </figure>
          </div>
        </div>
        <ol className="col-span-12 lg:col-span-7 lg:col-start-6">
          {p.words.map((item, index) => (
            <li
              key={item.word}
              className="philosophy-row group grid grid-cols-[2.5rem_1fr] gap-x-4 border-t border-line py-8 last:border-b sm:grid-cols-[3.5rem_1fr] lg:py-10"
              data-reveal
            >
              <span className="eyebrow pt-4 text-muted">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="display text-[clamp(3.25rem,8.5vw,7.5rem)] leading-[0.9] tracking-[-0.02em]">
                  {index % 2 === 1 ? <em className="text-teal-text">{item.word}</em> : item.word}
                </h3>
                <p className="mt-4 max-w-lg text-[1.08rem] text-muted">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <figure className="col-span-12 lg:hidden">
          <Photo name="field-notebook" sizes="100vw" frame="round" className="aspect-[3/2]" />
          <figcaption className="eyebrow mt-3 text-muted">
            FIELD NOTEBOOK · GRADE 2 LEAF STUDY
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
