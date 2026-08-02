/**
 * Upload the 8 project hero images to Sanity as assets and print
 * a JSON mapping of filename -> asset _id, for use in seed.
 */
import { createClient } from "@sanity/client";
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const envPath = resolve(__dirname, "../.env.local");
const env = {};
for (const line of readFileSync(envPath, "utf8").split("\n")) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m) env[m[1]] = m[2].trim().replace(/^"(.*)"$/, "$1");
}

if (!env.SANITY_API_TOKEN) {
  console.error("No SANITY_API_TOKEN in .env.local");
  process.exit(1);
}

const client = createClient({
  projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-01-01",
  token: env.SANITY_API_TOKEN,
  useCdn: false,
});

// project slug -> local hero image filename
const heroes = {
  velocity: "8pko4g12TPx6mCqPn9HmJmu8CzA_eb53.jpg",
  "the-perfect-frame": "w08JBQPFYIq2vr4OfcD9W6vxEug_cb89.jpeg",
  "spreading-the-word": "2nWXrWvPxxMHSpsOkNYf8KjzP7Q_6091.jpeg",
  "fresh-beginnings": "z3w3mzmmWHurhiPeiQFkXc5XPgU_acaf.jpeg",
  vistahaven: "RzBOpbFyAywEXNkFbMTKVhq44_5998.jpg",
  "kindred-space": "NbFTTP3LTcQw2s8139xTJnscc_190a.jpeg",
  "glow-theory": "PF25XS5yYHguqGbVYQvOMwsfKj8_93f6.jpg",
  "built-to-last": "ulKDNEgiDhhUyFNYTa4R0eyWjdE_4879.jpeg",
};

async function main() {
  const result = {};
  for (const [slug, file] of Object.entries(heroes)) {
    const abs = resolve(__dirname, `../public/assets/images/${file}`);
    if (!readFileSync(abs)) {
      console.error(`  ✗ missing ${abs}`);
      continue;
    }
    const buffer = readFileSync(abs);
    const asset = await client.assets.upload("image", buffer, {
      filename: file,
      contentType: file.endsWith(".png")
        ? "image/png"
        : file.endsWith(".jpeg")
          ? "image/jpeg"
          : "image/jpeg",
    });
    result[slug] = { file, assetId: asset._id };
    console.log(`  ✓ ${slug}: ${asset._id} (${file})`);
  }
  console.log("\nJSON:");
  console.log(JSON.stringify(result, null, 2));
}

main().catch((e) => {
  console.error("Failed:", e.message);
  process.exit(1);
});
