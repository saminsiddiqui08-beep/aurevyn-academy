import { Photo } from "@/components/ui/photo";
import { Eyebrow } from "@/components/ui/eyebrow";

type Props = {
  eyebrow: string;
  title: string;
  italic?: string;
  intro?: string;
  photo?: string;
  layout?: "split" | "full" | "type";
  children?: React.ReactNode;
  meta?: React.ReactNode;
};

function Title({
  title,
  italic,
  className = "",
}: {
  title: string;
  italic?: string;
  className?: string;
}) {
  return (
    <h1 className={`display page-title ${className}`}>
      <span className="title-line block overflow-hidden pb-[0.06em]">
        <span className="title-line-inner block">{title}</span>
      </span>
      {italic && (
        <span className="title-line block overflow-hidden pb-[0.12em]">
          <span className="title-line-inner gradient-word block">{italic}</span>
        </span>
      )}
    </h1>
  );
}

export function PageHead({
  eyebrow,
  title,
  italic,
  intro,
  photo,
  layout = "split",
  children,
  meta,
}: Props) {
  if (layout === "full" && photo) {
    return (
      <section
        data-header-photo
        data-section-tone="ink"
        className="page-head relative isolate flex min-h-[86svh] items-end overflow-hidden bg-ink text-chalk"
      >
        <Photo
          name={photo}
          sizes="100vw"
          preload
          className="!absolute inset-0"
          imgClassName="page-head-img"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(0deg,rgb(10_18_32/0.85)_0%,rgb(10_18_32/0.35)_45%,rgb(10_18_32/0.45)_100%)]"
        />
        <div className="wrap relative pt-40 pb-14 lg:pb-20">
          <Eyebrow tone="light">{eyebrow}</Eyebrow>
          <Title title={title} italic={italic} className="mt-5 max-w-5xl text-display-xl" />
          {intro && <p className="mt-6 max-w-2xl text-lead text-chalk/88">{intro}</p>}
          {meta}
          {children}
        </div>
      </section>
    );
  }

  return (
    <section
      data-section-tone="chalk"
      className="page-head relative isolate overflow-hidden pt-[calc(var(--header-h)+var(--safe-top)+3rem)] pb-16 lg:pb-24"
    >
      <div
        aria-hidden
        className="contour-bg absolute inset-0 -z-10 [mask-image:linear-gradient(180deg,#000,transparent_85%)] opacity-60"
      />
      <div className="wrap grid-12 items-end gap-y-10">
        <div
          className={
            layout === "split" && photo ? "col-span-12 lg:col-span-7" : "col-span-12 lg:col-span-10"
          }
        >
          <Eyebrow tone="teal">{eyebrow}</Eyebrow>
          <Title title={title} italic={italic} className="mt-5 text-display-xl" />
          {intro && <p className="mt-7 max-w-2xl text-lead text-muted">{intro}</p>}
          {meta}
          {children}
        </div>
        {layout === "split" && photo && (
          <div className="col-span-12 lg:col-span-5">
            <Photo
              name={photo}
              sizes="(min-width: 1024px) 38vw, 100vw"
              preload
              frame="arch"
              className="aspect-[4/5] w-full max-w-md lg:ml-auto"
            />
          </div>
        )}
      </div>
    </section>
  );
}
