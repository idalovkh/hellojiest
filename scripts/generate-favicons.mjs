import sharp from "sharp";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = join(root, "public");
const emblem = join(root, "src/assets/brand/emblem.png");
const tabCrop = { left: 500, top: 0, width: 400, height: 400 };

mkdirSync(publicDir, { recursive: true });

async function tabFavicon(size, output) {
  await sharp(emblem)
    .extract(tabCrop)
    .flatten({ background: "#ffffff" })
    .resize(size, size, { fit: "cover", position: "right", kernel: sharp.kernel.lanczos3 })
    .png({ compressionLevel: 9 })
    .toFile(output);
}

async function fullEmblem(size, output) {
  await sharp(emblem)
    .flatten({ background: "#ffffff" })
    .resize(size, size, {
      fit: "contain",
      background: "#ffffff",
      kernel: sharp.kernel.lanczos3,
    })
    .png({ compressionLevel: 9 })
    .toFile(output);
}

await Promise.all([
  tabFavicon(16, join(publicDir, "favicon-16.png")),
  tabFavicon(32, join(publicDir, "favicon-32.png")),
  tabFavicon(128, join(publicDir, "favicon-tab-128.png")),
  tabFavicon(512, join(publicDir, "favicon-tab-512.png")),
  fullEmblem(180, join(publicDir, "apple-touch-icon.png")),
  fullEmblem(192, join(publicDir, "favicon-192.png")),
  fullEmblem(512, join(publicDir, "favicon-512.png")),
]);

await sharp(emblem)
  .flatten({ background: "#ffffff" })
  .resize(512, 512, { fit: "contain", background: "#ffffff" })
  .webp({ quality: 92 })
  .toFile(join(publicDir, "favicon.webp"));

console.log("Done.");
