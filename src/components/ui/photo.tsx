import Image from "next/image";
import { image } from "@/data/images";

type Frame = "none" | "arch" | "round" | "circle";

const frames: Record<Frame, string> = {
  none: "",
  arch: "arch",
  round: "rounded-frame",
  circle: "[clip-path:circle(50%)]",
};

export function Photo({
  name,
  sizes,
  className = "",
  imgClassName = "",
  frame = "none",
  preload = false,
  fill = true,
  alt,
  focal,
}: {
  name: string;
  sizes: string;
  className?: string;
  imgClassName?: string;
  frame?: Frame;
  preload?: boolean;
  fill?: boolean;
  alt?: string;
  focal?: string;
}) {
  const entry = image(name);
  return (
    <div className={`relative overflow-hidden ${frames[frame]} ${className}`}>
      <Image
        src={entry.src}
        alt={alt ?? entry.alt}
        fill={fill}
        width={fill ? undefined : entry.width}
        height={fill ? undefined : entry.height}
        sizes={sizes}
        quality={75}
        placeholder={entry.blur ? "blur" : "empty"}
        blurDataURL={entry.blur || undefined}
        preload={preload}
        loading={preload ? "eager" : "lazy"}
        fetchPriority={preload ? "high" : undefined}
        className={`photo-grade object-cover ${imgClassName}`}
        style={{ objectPosition: focal ?? entry.focal }}
      />
    </div>
  );
}
