import sharp from "sharp";
import { readdir, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const source = process.argv[2] ?? "../work/assets";
const outDir = "public/images";
const heroes = new Set(["hero-morning", "hero-evening", "hero-morning-tall", "hero-evening-tall"]);

await mkdir(outDir, { recursive: true });
const files = (await readdir(source)).filter((f) => /\.(png|jpe?g)$/i.test(f)).sort();
const blurs = {};

for (const file of files) {
  const name = file.replace(/\.(png|jpe?g)$/i, "");
  const input = sharp(path.join(source, file));
  const meta = await input.metadata();
  const maxWidth = heroes.has(name) ? 2400 : 1600;
  const width = Math.min(meta.width ?? maxWidth, maxWidth);
  const isLayer = name.startsWith("layer-");

  if (isLayer) {
    await input
      .clone()
      .resize({ width })
      .webp({ quality: 80, alphaQuality: 90, effort: 6 })
      .toFile(path.join(outDir, `${name}.webp`));
  } else {
    await input
      .clone()
      .resize({ width })
      .jpeg({ quality: 86, mozjpeg: true, progressive: true })
      .toFile(path.join(outDir, `${name}.jpg`));
  }

  const tiny = await input.clone().resize({ width: 16 }).webp({ quality: 40 }).toBuffer();
  blurs[name] = `data:image/webp;base64,${tiny.toString("base64")}`;
  console.log(name, meta.width, meta.height);
}

await writeFile("src/data/image-blurs.json", JSON.stringify(blurs, null, 2) + "\n");
