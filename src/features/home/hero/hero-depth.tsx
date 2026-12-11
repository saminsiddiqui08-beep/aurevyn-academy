import Image from "next/image";
import { image } from "@/data/images";

export function HeroDepth() {
  const jali = image("layer-jali");
  const leaves = image("layer-leaves");
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-[5]">
      <div data-depth="jali" className="hero-jali absolute -inset-[6%]">
        <Image
          src={jali.src}
          alt=""
          fill
          sizes="(orientation: portrait) 180vw, 112vw"
          quality={70}
          loading="lazy"
          className="object-cover"
        />
      </div>
      <div
        data-depth="leaves"
        className="hero-leaves absolute -top-[4%] -right-[6%] h-[62%] w-[78%] sm:w-[62%] lg:h-[70%] lg:w-[54%]"
      >
        <Image
          src={leaves.src}
          alt=""
          fill
          sizes="(max-width: 640px) 80vw, 56vw"
          quality={70}
          loading="lazy"
          className="object-cover object-[100%_0%]"
        />
      </div>
    </div>
  );
}
