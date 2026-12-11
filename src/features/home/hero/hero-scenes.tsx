import { getImageProps } from "next/image";
import { image } from "@/data/images";

const SCENES = {
  morning: { wide: "hero-morning", tall: "hero-morning-tall" },
  evening: { wide: "hero-evening", tall: "hero-evening-tall" },
} as const;

type SceneName = keyof typeof SCENES;

function sceneSources(name: SceneName) {
  const wide = image(SCENES[name].wide);
  const tall = image(SCENES[name].tall);
  const common = { sizes: "100vw", quality: 75, alt: wide.alt };
  const wideProps = getImageProps({
    ...common,
    src: wide.src,
    width: wide.width,
    height: wide.height,
  }).props;
  const tallProps = getImageProps({
    ...common,
    src: tall.src,
    width: tall.width,
    height: tall.height,
  }).props;
  return { wide, tall, wideProps, tallProps };
}

export function heroPreloadData() {
  const out: Record<string, { wide: string; tall: string }> = {};
  for (const name of Object.keys(SCENES) as SceneName[]) {
    const { wideProps, tallProps } = sceneSources(name);
    out[name] = { wide: wideProps.srcSet ?? "", tall: tallProps.srcSet ?? "" };
  }
  return out;
}

const preloadScript = (data: string) =>
  `(function(){var D=${data};var m=document.documentElement.dataset.mode==='evening'?'evening':'morning';var d=D[m];[['(orientation: portrait)',d.tall],['(orientation: landscape)',d.wide]].forEach(function(p){var l=document.createElement('link');l.rel='preload';l.as='image';l.setAttribute('imagesrcset',p[1]);l.setAttribute('imagesizes','100vw');l.media=p[0];l.setAttribute('fetchpriority','high');document.head.appendChild(l)})})();`;

const activateScript = `(function(){var m=document.documentElement.dataset.mode==='evening'?'evening':'morning';var i=document.querySelector('[data-scene="'+m+'"] img');if(i){i.setAttribute('fetchpriority','high');i.decoding='sync';i.loading='eager'}})();`;

export function HeroScenes() {
  return (
    <div data-hero-scenes className="absolute inset-0">
      <script
        dangerouslySetInnerHTML={{ __html: preloadScript(JSON.stringify(heroPreloadData())) }}
      />
      {(Object.keys(SCENES) as SceneName[]).map((name) => {
        const { wide, tall, wideProps, tallProps } = sceneSources(name);
        const { srcSet: _wideSet, ...imgProps } = wideProps;
        return (
          <div key={name} data-scene={name} className="hero-scene absolute inset-0">
            <div className="hero-drift absolute inset-0">
              <picture>
                <source media="(orientation: portrait)" srcSet={tallProps.srcSet} sizes="100vw" />
                <source media="(orientation: landscape)" srcSet={_wideSet} sizes="100vw" />
                <img
                  {...imgProps}
                  alt={name === "morning" ? wide.alt : image("hero-evening").alt}
                  loading="lazy"
                  decoding="async"
                  suppressHydrationWarning
                  className="hero-img photo-grade absolute inset-0 size-full object-cover"
                  style={{
                    ["--focal-wide" as string]: wide.focal,
                    ["--focal-tall" as string]: tall.focal,
                  }}
                />
              </picture>
            </div>
          </div>
        );
      })}
      <script dangerouslySetInnerHTML={{ __html: activateScript }} />
    </div>
  );
}
