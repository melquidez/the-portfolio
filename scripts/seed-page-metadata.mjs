/**
 * Seed page metadata (SEO + social) for all static pages into Sanity.
 * Run:  node scripts/seed-page-metadata.mjs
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

const pages = [
  {
    slug: "home",
    title: "Creative · Developer · Growth Strategist",
    description:
      "MELQUIDEZ is Melquidez Lazaro — a self-taught designer, full-stack developer, and growth strategist bridging design, code, and brand strategy to build digital experiences that move businesses forward.",
    ogTitle: "MELQUIDEZ — Creative · Developer · Growth Strategist",
    ogDescription:
      "Design, code, and marketing as one integrated way of thinking — with AI and automation woven in at every layer.",
  },
  {
    slug: "about",
    title: "About — My Story",
    description:
      "From a high-school HTML lesson to design, the printing press, and growth marketing — the journey of Melquidez Lazaro, a self-taught designer, developer, and growth strategist.",
    ogTitle: "My Story — Melquidez Lazaro",
    ogDescription:
      "Dropout → designer → developer → growth strategist. Design, code, and marketing — one integrated way of thinking.",
  },
  {
    slug: "services",
    title: "Services",
    description:
      "Full-spectrum capabilities — branding & print design, web design & UI/UX, full-stack development, and growth marketing. Design precision from print, technical depth from production apps, strategic thinking from marketing.",
    ogTitle: "Services — MELQUIDEZ",
    ogDescription:
      "Branding & print, web design & UI/UX, full-stack development, and growth marketing — capabilities across the full spectrum.",
  },
  {
    slug: "projects",
    title: "Projects & Case Studies",
    description:
      "A selection of work spanning branding, web design, development, and marketing — from launch campaigns and e-commerce builds to product identities and full platforms.",
    ogTitle: "Projects — MELQUIDEZ",
    ogDescription:
      "Launch campaigns, e-commerce builds, product identities, and full platforms — a selection of work across branding, web, development, and marketing.",
  },
  {
    slug: "blog",
    title: "Blog",
    description:
      "Notes on AI, creative workflows, and growth strategy from Melquidez Lazaro — where design, code, and marketing meet.",
    ogTitle: "Blog — MELQUIDEZ",
    ogDescription:
      "AI, creative workflows, and growth strategy from the mind of Melquidez Lazaro.",
  },
  {
    slug: "contact",
    title: "Contact",
    description:
      "Let's build something together. Reach out for brand identity, web design and development, or growth strategy.",
    ogTitle: "Contact — MELQUIDEZ",
    ogDescription:
      "Start a conversation about your next project — brand, web, or growth.",
  },
];

async function main() {
  console.log(`Seeding ${pages.length} page metadata docs…`);
  for (const p of pages) {
    await client.createOrReplace({
      _id: `pageMeta-${p.slug}`,
      _type: "pageMetadata",
      ...p,
    });
    console.log(`  ✓ ${p.slug}`);
  }
  console.log("Done. Edit them in Studio → Page Metadata.");
}

main().catch((e) => {
  console.error("Failed:", e.message);
  process.exit(1);
});
