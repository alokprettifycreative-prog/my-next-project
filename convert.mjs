import sharp from "sharp";
import { readdir } from "node:fs/promises";
import path from "node:path";

for (const dir of ["public/assets/images", "public/assets/icon"]) {
  for (const file of await readdir(dir)) {
    if (!/\.png$/i.test(file)) continue;
    const input = path.join(dir, file);
    const output = input.replace(/\.png$/i, ".webp");
    await sharp(input).webp({ quality: 80 }).toFile(output);
    console.log("Created", output);
  }
}
