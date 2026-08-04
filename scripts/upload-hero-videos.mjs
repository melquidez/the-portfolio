import { createClient } from "@sanity/client";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../.env.local") });

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-01-01",
  useCdn: false,
  token: process.env.SANITY_API_TOKEN,
});

async function uploadVideo(fileName) {
  const filePath = path.resolve(__dirname, "../public/assets/videos", fileName);
  if (!fs.existsSync(filePath)) {
    console.error(`missing: ${fileName}`);
    process.exit(1);
  }
  const buffer = fs.readFileSync(filePath);
  console.log(`Uploading ${fileName} (${(buffer.length / 1048576).toFixed(1)} MB)...`);
  const asset = await client.assets.upload("file", buffer, {
    filename: fileName,
    contentType: "video/mp4",
  });
  console.log(`  -> ${asset._id}`);
  return asset._id;
}

async function main() {
  const desktop = await uploadVideo("hero-video-1.mp4");
  const mobile = await uploadVideo("hero-video-2.mp4");
  console.log("\nDESKTOP_ASSET:", desktop);
  console.log("MOBILE_ASSET:", mobile);
}

main().catch((e) => {
  console.error("FAILED:", e.message);
  process.exit(1);
});
