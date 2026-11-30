import fs from "node:fs/promises";
import path from "node:path";
import { STOCK_PHOTO_IDS } from "./stock-images.mjs";

const OUT = "public/products/stock";
const WORKERS = 5;

await fs.mkdir(OUT, { recursive: true });
const photos = new Array(STOCK_PHOTO_IDS.length);
let next = 0;

async function downloadWorker() {
  while (next < STOCK_PHOTO_IDS.length) {
    const index = next++;
    const id = STOCK_PHOTO_IDS[index];
    const metadataResponse = await fetch(`https://unsplash.com/napi/photos/${id}`);
    if (!metadataResponse.ok) {
      throw new Error(`Unsplash metadata request failed for ${id}: ${metadataResponse.status}`);
    }

    const photo = await metadataResponse.json();
    const imageUrl = new URL(photo.urls.raw);
    imageUrl.searchParams.set("fit", "max");
    imageUrl.searchParams.set("fm", "jpg");
    imageUrl.searchParams.set("q", "85");
    imageUrl.searchParams.set("w", "1000");

    const imageResponse = await fetch(imageUrl);
    if (!imageResponse.ok) {
      throw new Error(`Unsplash image request failed for ${id}: ${imageResponse.status}`);
    }

    const bytes = Buffer.from(await imageResponse.arrayBuffer());
    if (imageResponse.headers.get("content-type")?.split(";")[0] !== "image/jpeg" ||
        bytes[0] !== 0xff || bytes[1] !== 0xd8) {
      throw new Error(`Expected JPEG photo for ${id}`);
    }

    const filename = `${id}.jpg`;
    await fs.writeFile(path.join(OUT, filename), bytes);
    photos[index] = {
      filename,
      description: photo.alt_description || photo.description || "Fashion or footwear photo",
      photographer: photo.user.name,
      profile: photo.user.links.html,
      source: photo.links.html,
    };
    console.log(`Downloaded ${filename}`);
  }
}

await Promise.all(Array.from({ length: WORKERS }, () => downloadWorker()));

const credits = [
  "Unsplash stock photo credits",
  "",
  "Photos are stored locally in this directory and are not hotlinked at runtime.",
  "Unsplash License: https://unsplash.com/license",
  "The license generally permits free commercial and non-commercial use; attribution is not required, but is provided here as a courtesy. See the license for full terms.",
  "",
  ...photos.map((photo) =>
    `${photo.filename} — ${photo.description}\n` +
    `  Photo: ${photo.source}\n` +
    `  Photographer: ${photo.photographer} (${photo.profile})`
  ),
  "",
];
await fs.writeFile(path.join(OUT, "UNSPLASH-CREDITS.txt"), credits.join("\n"));
console.log(`Downloaded ${photos.length} distinct Unsplash photos.`);
