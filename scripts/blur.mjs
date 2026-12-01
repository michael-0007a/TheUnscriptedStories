// Tiny blurred stand-ins for every photo, shown while the real one loads.
// Run after adding photos: node scripts/blur.mjs
import sharp from "sharp";
import { readdir, writeFile } from "node:fs/promises";

const dir = "public/images";
const out = {};
for (const file of (await readdir(dir)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort()) {
  const buf = await sharp(`${dir}/${file}`).resize(12).blur(1).webp({ quality: 40 }).toBuffer();
  out[`/images/${file}`] = `data:image/webp;base64,${buf.toString("base64")}`;
}
await writeFile("content/blur.json", JSON.stringify(out, null, 0) + "\n");
console.log(`${Object.keys(out).length} placeholders, ${JSON.stringify(out).length} bytes`);
