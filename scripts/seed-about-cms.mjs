/* eslint-disable no-console */
/**
 * Seed script — populates the About page content + static-page heroes in Sanity.
 * Run: node scripts/seed-about-cms.mjs
 * Requires .env.local with SANITY_API_TOKEN (editor token).
 */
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

const ASSETS = path.resolve(__dirname, "../public/assets/images");

/** Upload a local image; returns a Sanity image reference (asset _id). */
async function uploadImage(filename) {
  const filePath = path.join(ASSETS, filename);
  if (!fs.existsSync(filePath)) {
    console.warn(`  ! missing image: ${filename}`);
    return null;
  }
  const buffer = fs.readFileSync(filePath);
  const asset = await client.assets.upload("image", buffer, {
    filename,
    contentType: filename.endsWith(".png") ? "image/png" : "image/jpeg",
  });
  console.log(`  uploaded: ${filename} -> ${asset._id}`);
  return { _type: "image", asset: { _type: "reference", _ref: asset._id } };
}

async function main() {
  console.log("=== Uploading images ===");

  // Heroes
  const servicesHero = await uploadImage("6GwrKzXzNodjRpfhql82bLNul1E_c015.jpeg");
  const aboutHero = await uploadImage("29amBkkRhwTMnqGwWbRkfjBNCI_fb9f.jpg");
  const whoAmIImage = await uploadImage("xmKml0E7v2iBI4zbbj0yVccaQwg_2463.jpeg");

  // Milestone images
  const m1img = await uploadImage("w2FmcyGiPZYmAcFpbkNNeO3Js.jpg");
  const m2img = await uploadImage("hTjT0Ge5LRSHnKAHwO04a4AWwJ0_d17c.jpg");
  const m3img = await uploadImage("Ehe1vw9hMmZYp7mqlDMbJjOE_d040.jpg");
  const m4img = await uploadImage("1090ywzoHuKh0bmPPJb81QQzRI.jpg");
  const m5img = await uploadImage("xEUHhQjoLxe4rWAKw9xE8rNsLDQ.jpg");

  console.log("\n=== Publishing static-page heroes (pageMetadata) ===");

  const heroPatches = [
    {
      id: "pageMeta-services",
      heroHeading: "services",
      heroTagline:
        "The most interesting work happens where disciplines collide — design, code, and strategy in one craft.",
      heroBgImage: servicesHero,
      heroHashColor: "#f55733",
    },
    {
      id: "pageMeta-projects",
      heroHeading: "projects",
      heroTagline:
        "Innovation begins with curiosity — and we never stop asking better questions.",
      heroBgImage: null, // projects page keeps its existing Sanity CDN image as fallback
      heroHashColor: "#f55733",
    },
    {
      id: "pageMeta-contact",
      heroHeading: "contact",
      heroTagline: "Every great project starts with a conversation. Let's start yours.",
      heroBgImage: servicesHero,
      heroHashColor: "#f55733",
    },
    // About hero lives on the aboutPage doc (not pageMetadata) — skip pageMeta-about hero.
  ];

  for (const p of heroPatches) {
    const patch = {
      heroHeading: p.heroHeading,
      heroTagline: p.heroTagline,
      heroHashColor: p.heroHashColor,
    };
    if (p.heroBgImage) patch.heroBgImage = p.heroBgImage;
    await client.patch(p.id).set(patch).commit();
    console.log(`  patched ${p.id} hero`);
  }

  console.log("\n=== Creating aboutPage doc ===");

  const doc = {
    _id: "aboutPage",
    _type: "aboutPage",
    heroHeading: "about",
    heroTagline:
      "A designer who learned to code. A developer who learned to market. A builder at heart.",
    heroBgImage: aboutHero,
    heroHashColor: "#f55733",

    whoAmILabel: "Who I Am",
    whoAmIHeading: "Creative. Developer. Growth Strategist.",
    whoAmIImage,
    whoAmIBody: [
      {
        _type: "block",
        style: "normal",
        _key: "p1",
        markDefs: [],
        children: [
          { _type: "span", _key: "s1", text: "I'm " },
          { _type: "span", _key: "s2", text: "Melquidez Lazaro", marks: ["b1"] },
          { _type: "span", _key: "s3", text: " — and MELQUIDEZ is me. A single, multi-disciplinary professional who started in a " },
          { _type: "span", _key: "s4", text: "high school computer lab", marks: ["b2"] },
          { _type: "span", _key: "s5", text: " with a single HTML lesson and never looked back." },
        ],
        markDefs: [
          { _key: "b1", _type: "strong" },
          { _key: "b2", _type: "strong" },
        ],
      },
      {
        _type: "block",
        style: "normal",
        _key: "p2",
        markDefs: [],
        children: [
          { _type: "span", _key: "s1", text: "I was a college dropout who couldn't get hired as a developer — so I " },
          { _type: "span", _key: "s2", text: "pivoted to design", marks: ["b1"] },
          { _type: "span", _key: "s3", text: ", taught myself Photoshop, and learned through real client work. Landed a role as a " },
          { _type: "span", _key: "s4", text: "Graphic Artist at a printing press", marks: ["b2"] },
          { _type: "span", _key: "s5", text: ", learned production machinery and layout from the inside, while freelancing code on the side." },
        ],
        markDefs: [
          { _key: "b1", _type: "strong" },
          { _key: "b2", _type: "strong" },
        ],
      },
      {
        _type: "block",
        style: "normal",
        _key: "p3",
        markDefs: [],
        children: [
          { _type: "span", _key: "s1", text: "A management shift moved me into " },
          { _type: "span", _key: "s2", text: "marketing", marks: ["b1"] },
          { _type: "span", _key: "s3", text: ". That's when I realized marketing and technology share the same DNA — neither is ever settled. Today I focus on " },
          { _type: "span", _key: "s4", text: "growth strategy", marks: ["b2"] },
          { _type: "span", _key: "s5", text: " while exploring how AI and automation can transform how marketing gets done." },
        ],
        markDefs: [
          { _key: "b1", _type: "strong" },
          { _key: "b2", _type: "strong" },
        ],
      },
      {
        _type: "block",
        style: "normal",
        _key: "p4",
        markDefs: [],
        children: [
          { _type: "span", _key: "s1", text: "MELQUIDEZ is where all these paths meet. Design, code, marketing, AI — not separate skills, but one integrated way of thinking." },
        ],
        markDefs: [],
      },
    ],
    stats: [
      { _key: "stat1", label: "Years Experience", value: 10, suffix: "" },
      { _key: "stat2", label: "Graphics Done", value: 100, suffix: "+" },
      { _key: "stat3", label: "Web Projects", value: 10, suffix: "+" },
      { _key: "stat4", label: "Marketing", value: 3, suffix: "yr" },
    ],

    journeyLabel: "My Journey",
    journeyHeading: "A Decade of Making Things",
    journeySubheading:
      "My path wasn't linear. It was driven by pure curiosity — from HTML in Notepad to Photoshop freelancing, from printing presses to full-time marketing, always chasing the question: \"How does this work, and how can I use it?\"",
    milestones: [
      {
        _key: "m1",
        date: "2005–2010",
        title: "The Spark — HTML, Curiosity, Dropout",
        desc: "High school computer lab. One subject taught us how to use a computer and the internet — and that was it. The curiosity was unstoppable. I started learning HTML in Notepad, rented PCs outside school, built websites on free hosting. My favorite tag was <marquee>. I made JavaScript fireworks. I was hooked.",
        image: m1img,
        accent: "#f55733",
        tags: ["HTML", "JavaScript", "Free Hosting", "Self-Taught"],
        projects: [],
      },
      {
        _key: "m2",
        date: "2010–2018",
        title: "Pivot to Design",
        desc: "College didn't work out. The teaching wasn't good, so I dropped out and tried freelancing as a developer — but who wants to hire a dropout? So I pivoted. I taught myself Photoshop, started with the pen tool to cut out backgrounds, and the rest was curiosity again. I got design gigs, made a lot of mistakes, learned the hard way. But those failures taught me more than any classroom could.",
        image: m2img,
        accent: "#15bf5f",
        tags: ["Photoshop", "Pen Tool", "Freelance", "Design Gigs"],
        projects: [],
      },
      {
        _key: "m3",
        date: "2018–2021",
        title: "The Printing Press & Side-Hustle Dev",
        desc: "I finally landed a job: Graphic Artist at a printing press company. I learned the machines — how they operate, layout constraints, reverse printing, production tolerances. I developed products and services for the company, collaborated with sales to understand what clients actually needed, and helped improve their offerings. Meanwhile, I never stopped coding. I took freelance dev projects, studied IoT and machine learning on the side, and even accepted students as clients — building robotics circuits, system architectures, and full thesis projects. The range of challenges was incredible.",
        image: m3img,
        accent: "#5b7cfa",
        tags: ["Print Production", "Product Development", "IoT", "Machine Learning", "Robotics"],
        projects: [
          { _type: "reference", _ref: "p-kindred-space" },
          { _type: "reference", _ref: "p-vistahaven" },
        ],
      },
      {
        _key: "m4",
        date: "2021–2023",
        title: "Product Design Meets Marketing",
        desc: "I was hired as a Graphic Designer with a focus on product development — inhouse and private label. I built packaging, product visuals, and brand collateral. Then a change in management moved me into Marketing. At first it felt like a detour, but I quickly realized: marketing and technology are almost the same thing. Neither is ever settled. What works today might not work tomorrow. That uncertainty became my fuel instead of my fear.",
        image: m4img,
        accent: "#f5c433",
        tags: ["Product Design", "Private Label", "Brand Collateral", "Marketing Pivot"],
        projects: [],
      },
      {
        _key: "m5",
        date: "2023–Present",
        title: "Growth Marketing & Building Forward",
        desc: "Today I work full-time in marketing, focused on growth strategy. But I'm still the same person who made <marquee> tags in Notepad. I keep building — web apps, AI integration experiments, automation pipelines. I'm obsessed with how artificial intelligence can transform creative and marketing workflows, and I'm learning every day. Five years into this role, and it still doesn't feel mundane. That's how I know I'm where I belong: at the bridge between technology and marketing.",
        image: m5img,
        accent: "#a855f7",
        tags: ["Growth Strategy", "AI Integration", "Marketing Automation", "Web Apps"],
        projects: [
          { _type: "reference", _ref: "p-glow-theory" },
          { _type: "reference", _ref: "p-built-to-last" },
        ],
      },
    ],

    specialtiesLabel: "What I Do",
    specialtiesHeading: "Skills Across the Full Spectrum",
    specialtiesSubheading:
      "I don't fit neatly into a single box. That's the point. These are the disciplines I move between — and the connections between them are where the real value lives.",
    specialties: [
      {
        _key: "sp1",
        title: "Print & Product Design",
        desc: "Deep knowledge of printing rules, production standards, and design-for-manufacturing. I don't just design — I design things that can actually be made.",
        iconName: "print",
        color: "#f55733",
      },
      {
        _key: "sp2",
        title: "Full-Stack Development",
        desc: "End-to-end web development from wireframes to deployment. UI/UX design, responsive frontends, robust backends — I build things that work, look good, and scale.",
        iconName: "code",
        color: "#5b7cfa",
      },
      {
        _key: "sp3",
        title: "Growth Marketing",
        desc: "Data-informed brand growth strategy. I combine creative execution with analytical rigor — running campaigns, optimizing funnels, and measuring what actually moves the needle.",
        iconName: "growth",
        color: "#f5c433",
      },
      {
        _key: "sp4",
        title: "AI Integration",
        desc: "Exploring how AI transforms creative and marketing workflows. From prompt engineering to automation pipelines — I'm learning, building, and applying the latest in machine learning to real marketing problems.",
        iconName: "ai",
        color: "#a855f7",
      },
    ],

    philosophyLabel: "My Philosophy",
    philosophyHeading1: "Design without strategy is decoration.",
    philosophyHeading2: "Strategy without execution is theory.",
    philosophyBody: [
      {
        _type: "block",
        style: "normal",
        _key: "ph1",
        markDefs: [],
        children: [
          { _type: "span", _key: "s1", text: "I believe the best work comes from understanding the full picture — not just one corner of it. That's why I never stopped learning. Every new skill I pick up makes the rest of my toolkit stronger." },
        ],
      },
      {
        _type: "block",
        style: "normal",
        _key: "ph2",
        markDefs: [],
        children: [
          { _type: "span", _key: "s1", text: "Whether it's a brand identity, a web application, or a growth campaign — I bring the same curiosity, precision, and multi-disciplinary perspective to every project." },
        ],
      },
    ],
  };

  await client.createOrReplace(doc);
  console.log("  created aboutPage doc");

  console.log("\n=== Done ===");
}

main().catch((e) => {
  console.error("FAILED:", e.message);
  process.exit(1);
});
