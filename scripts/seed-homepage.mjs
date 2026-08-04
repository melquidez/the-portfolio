import { createClient } from "@sanity/client";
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

const DESKTOP_ASSET = "file-ed804af1a980eb3d77e425fc9e8802e6157f20a0-mp4";
const MOBILE_ASSET = "file-959e65ea5e67c4688baa1cd9270a1114d32205d7-mp4";

async function main() {
  const doc = {
    _id: "homePage",
    _type: "homePage",
    heroKicker: "Creative · Developer · Growth Strategist",
    heroHeading: "melquidez",
    heroSubtitle:
      "Bridging design, code, and brand strategy to build digital experiences that actually move businesses forward.",
    heroVideoDesktop: {
      _type: "file",
      asset: { _type: "reference", _ref: DESKTOP_ASSET },
    },
    heroVideoMobile: {
      _type: "file",
      asset: { _type: "reference", _ref: MOBILE_ASSET },
    },
  };
  await client.createOrReplace(doc);
  console.log("homePage doc created/updated");
}

main().catch((e) => {
  console.error("FAILED:", e.message);
  process.exit(1);
});
