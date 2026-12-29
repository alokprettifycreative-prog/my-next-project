import sharp from "sharp";
import { readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

for (const file of await readdir("public", { recursive: true })) {
  if (!/\.(png|jpe?g)$/i.test(file)) continue;
  const input = path.join("public", file);
  const output = input.replace(/\.(png|jpe?g)$/i, ".webp");
  if (existsSync(output)) {
    console.log("Skipped (already exists):", input);
    continue;
  }
  await sharp(input).webp({ quality: 80 }).toFile(output);
  console.log("Created", output);
}
