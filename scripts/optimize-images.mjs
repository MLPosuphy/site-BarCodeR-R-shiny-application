// Turns the PNG files of images/app-previews/ into the light WebP files served by
// the site, and records their dimensions for the <Img> component.
// Run `npm run images` after adding or replacing a PNG, then commit the result.
import { createHash } from "node:crypto";
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import sharp from "sharp";

const source = "images/app-previews";
const target = "public/app-previews";
const widths = [480, 960];
const maxWidth = 1920;
const logoFile = "barcoder-logo.png";

await rm(target, { recursive: true, force: true });
await mkdir(target, { recursive: true });

const files = (await readdir(source)).filter(file => file.endsWith(".png") && file !== logoFile).sort();
const manifest = Object.fromEntries(await Promise.all(files.map(async file => {
  const name = file.slice(0, -4);
  const image = sharp(`${source}/${file}`);
  const { width, height } = await image.metadata();
  const full = Math.min(width, maxWidth);
  const outputs = [...widths.filter(size => size < full * 0.8), full];
  const hash = createHash("sha256");
  const buffers = await Promise.all(outputs.map(size => image.clone()
    .resize({ width: size })
    .webp({ quality: 84, smartSubsample: true, effort: 6 })
    .toBuffer()));
  buffers.forEach(buffer => hash.update(buffer));
  await Promise.all(buffers.map((buffer, index) => writeFile(`${target}/${name}-${outputs[index]}.webp`, buffer)));
  // Browsers keep the images for a week: the version makes them fetch a new one at once.
  return [name, { width: full, height: Math.round(height * full / width), widths: outputs, version: hash.digest("hex").slice(0, 8) }];
})));
await writeFile("src/images.json", `${JSON.stringify(manifest, null, 2)}\n`);

// Icons: the drawing of the logo only. The wordmark starts below y = 1103.
const icon = await sharp(`${source}/${logoFile}`).extract({ left: 61, top: 2, width: 1100, height: 1100 }).png().toBuffer();
await Promise.all([
  sharp(icon).resize(48).png().toFile(`${target}/icon-48.png`),
  sharp(icon).resize(192).png({ palette: true }).toFile(`${target}/icon-192.png`),
  sharp(icon).resize(160).flatten({ background: "#ffffff" }).extend({ top: 10, bottom: 10, left: 10, right: 10, background: "#ffffff" }).png({ palette: true }).toFile(`${target}/apple-touch-icon.png`),
  sharp(icon).resize(135).webp({ quality: 88 }).toFile(`${target}/icon-135.webp`),
  // Image shown when a page is shared: 1200 x 630, as expected by social networks.
  sharp(`${source}/screen-home-current.png`).resize(1200, 630, { fit: "cover", position: "top" })
    .jpeg({ quality: 84, mozjpeg: true }).toFile(`${target}/share.jpg`),
]);
console.log(`${files.length} images converted.`);
