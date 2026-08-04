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

async function main() {
  const doc = {
    _id: "servicesPage",
    _type: "servicesPage",
    offerLabel: "What I Offer",
    offerHeading: "Capabilities Across the Full Spectrum",
    offerSubheading:
      "I bring a rare combination: design precision from years in print, technical depth from building production web apps, and strategic thinking from full-time marketing work. These aren't separate services — they're different lenses on the same problem.",
    bridgeLabel: "Where I'm Headed",
    bridgeHeading: "Bridging AI & Marketing",
    bridgeBody: [
      {
        _type: "block",
        style: "normal",
        _key: "b1",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s1",
            text: "I'm actively exploring how artificial intelligence can transform marketing workflows — from content generation and personalization to campaign optimization and predictive analytics.",
          },
        ],
      },
      {
        _type: "block",
        style: "normal",
        _key: "b2",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s1",
            text: "The lines between creative, technical, and strategic work are blurring. I want to be at the front of that curve.",
          },
        ],
      },
    ],
    bridgeCtaText: "Let's Talk",
    bridgeCtaLink: "/contact",
  };

  await client.createOrReplace(doc);
  console.log("servicesPage doc created/updated");
}

main().catch((e) => {
  console.error("FAILED:", e.message);
  process.exit(1);
});
