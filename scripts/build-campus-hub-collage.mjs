import sharp from "sharp";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Pin the public captures so the portfolio image can be reproduced.
const revision = "26ac635772875702e41c03b000db4b2ae0fbc626";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const cache = path.join(root, ".cache", "campus-hub", revision);
const captures = ["hub", "edt", "carte"];
await mkdir(cache, { recursive: true });

for (const name of captures) {
  const file = path.join(cache, `${name}.gif`);
  let bytes;
  try {
    bytes = await readFile(file);
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    const url = `https://codeberg.org/AerLight/Notes_insa/raw/commit/${revision}/screenshots/${name}.gif`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${name}: HTTP ${response.status}`);
    bytes = Buffer.from(await response.arrayBuffer());
    await writeFile(file, bytes);
  }
  const meta = await sharp(bytes, { animated: true }).metadata();
  console.log(`${name}: ${meta.width} x ${meta.pageHeight}, ${meta.pages} frames`);

  if (process.argv.includes("--inspect")) {
    const frames = [
      ...new Set([0, 0.25, 0.5, 0.75, 1].map((n) => Math.round(n * (meta.pages - 1)))),
    ];
    const width = 270;
    const height = Math.round((width * meta.pageHeight) / meta.width);
    const inputs = await Promise.all(
      frames.map(async (page, i) => ({
        input: await sharp(bytes, { page, pages: 1 }).resize(width, height).png().toBuffer(),
        left: i * (width + 16),
        top: 28,
      }))
    );
    const labels = Buffer.from(
      `<svg width="${frames.length * (width + 16)}" height="28"><g font-family="sans-serif" font-size="15" fill="#202821">${frames.map((frame, i) => `<text x="${i * (width + 16)}" y="20">Frame ${frame}</text>`).join("")}</g></svg>`
    );
    inputs.push({ input: labels, left: 0, top: 0 });
    await sharp({
      create: {
        width: frames.length * (width + 16),
        height: height + 28,
        channels: 3,
        background: "#f6f5f1",
      },
    })
      .composite(inputs)
      .png()
      .toFile(path.join(cache, `${name}-frames.png`));
  }
}

if (process.argv.includes("--inspect")) process.exit(0);

// A native SVG layout keeps the app's actual pixels, labels, and colours.
const width = 1400;
const height = 1000;
const screens = [
  { name: "edt", frame: 104, x: 130, y: 155, width: 310 },
  { name: "hub", frame: 0, x: 525, y: 110, width: 350 },
  { name: "carte", frame: 0, x: 960, y: 155, width: 310 },
];
const images = await Promise.all(
  screens.map(async (screen) => {
    const buffer = await sharp(path.join(cache, `${screen.name}.gif`), {
      page: screen.frame,
      pages: 1,
    })
      .png()
      .toBuffer();
    const meta = await sharp(buffer).metadata();
    return {
      ...screen,
      height: (screen.width * meta.height) / meta.width,
      uri: buffer.toString("base64"),
    };
  })
);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <filter id="shadow" x="-30%" y="-20%" width="160%" height="150%">
      <feDropShadow dx="0" dy="14" stdDeviation="18" flood-color="#202821" flood-opacity="0.10"/>
    </filter>
    ${images.map((s, i) => `<clipPath id="screen-${i}"><rect x="${s.x}" y="${s.y}" width="${s.width}" height="${s.height}" rx="22"/></clipPath>`).join("\n")}
  </defs>
  <rect width="${width}" height="${height}" fill="#ebece5"/>
  ${images
    .map(
      (
        s,
        i
      ) => `<rect x="${s.x - 5}" y="${s.y - 5}" width="${s.width + 10}" height="${s.height + 10}" rx="27" fill="#fff" filter="url(#shadow)"/>
    <image href="data:image/png;base64,${s.uri}" x="${s.x}" y="${s.y}" width="${s.width}" height="${s.height}" clip-path="url(#screen-${i})"/>`
    )
    .join("\n")}
</svg>`;

const png = path.join(root, "public/images/notes-insa-collage.png");
const webp = path.join(root, "public/images/optimized/notes-insa-collage.webp");
await mkdir(path.dirname(webp), { recursive: true });
await sharp(Buffer.from(svg)).png().toFile(png);
const result = await sharp(png).webp({ quality: 88 }).toFile(webp);
console.log(`Wrote ${width} x ${height} collage, WebP ${(result.size / 1024).toFixed(1)} KB`);
