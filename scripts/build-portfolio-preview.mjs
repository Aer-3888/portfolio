import sharp from "sharp";
import { readFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Browser recordings live in the ignored cache, not in the shipped website.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const frameDir = path.join(root, ".cache/portfolio-motion");
const output = path.join(root, "public/images/optimized");
await mkdir(output, { recursive: true });
const frames = [];
for (let index = 0; index <= 40; index++) {
  const file = path.join(frameDir, `frame-${String(index).padStart(3, "0")}.png`);
  const bytes = await readFile(file);
  frames.push(
    await sharp(bytes)
      .resize({ width: 1536, height: 1152, fit: "contain", background: "#f6f5f1" })
      .png()
      .toBuffer()
  );
}

// Return through the same frames so the loop joins without a jump.
const sequence = [...frames, ...frames.slice(1, -1).reverse()];
const delay = sequence.map((_, index) => (index < frames.length ? 90 : 70));
delay[0] = 1300;
delay[frames.length - 1] = 900;
const file = path.join(output, "portfolio-preview.webp");
const info = await sharp(sequence, { join: { animated: true } })
  .webp({ effort: 5, quality: 92, mixed: true, delay, loop: 0 })
  .toFile(file);
const duration = delay.reduce((total, frameDelay) => total + frameDelay, 0);
console.log(`WebP: ${sequence.length} frames, ${(info.size / 1024).toFixed(0)} KB, ${duration} ms`);
