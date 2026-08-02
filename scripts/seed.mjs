/**
 * Seed script: pushes the portfolio's existing content into Sanity.
 *
 * Run:  node scripts/seed.mjs
 * Uses SANITY_API_TOKEN + project/dataset from .env.local (loaded manually below).
 *
 * Idempotent-ish: uses createOrReplace keyed on the document _id so re-running
 * updates existing docs rather than duplicating them.
 */
import { createClient } from "@sanity/client";
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

// Map of project slug -> Sanity image asset id (uploaded hero covers)
// scripts/upload-heroes.mjs + scripts/hero-assets.json (see AGENTS.md).
const heroAssets = JSON.parse(
  readFileSync(resolve(__dirname, "./hero-assets.json"), "utf8"),
);

// Load .env.local manually (plain KEY=value, no nested quoting needed)
const envPath = resolve(__dirname, "../.env.local");
const env = {};
for (const line of readFileSync(envPath, "utf8").split("\n")) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m) env[m[1]] = m[2].trim().replace(/^"(.*)"$/, "$1");
}

const client = createClient({
  projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-01-01",
  token: env.SANITY_API_TOKEN,
  useCdn: false,
});

// ---------------------------------------------------------------------------
// PROJECTS  (8)  — image = local filename served from /assets/images
// ---------------------------------------------------------------------------
const projects = [
  {
    _id: "p-velocity",
    title: "VeloCity",
    slug: "velocity",
    category: "Marketing",
    color: "#f55733",
    subtitle: "Product launch strategy and campaign for an urban e-bike startup.",
    description:
      "VeloCity is a fast-growing startup building lightweight electric bikes for city commuters. With their new model ready for market, they partnered with us to create a compelling launch strategy and marketing campaign.",
    heroImage: "8pko4g12TPx6mCqPn9HmJmu8CzA_eb53.jpg",
    client: "VeloCity",
    industry: "Urban Mobility / Tech",
    year: "2025",
    duration: "4 weeks",
    objective:
      "To develop a full-funnel digital marketing campaign including landing pages, launch video, email automation, and paid ad creative.",
    challenge:
      "The team had limited visual assets and only 6 weeks until product launch. We needed to move quickly while still telling a story that connected tech, design, and lifestyle.",
    result:
      "The launch campaign led to 1,200+ waitlist signups within the first 10 days. VeloCity exceeded their pre-order goal by 35% and gained coverage in two major mobility tech blogs.",
    resultStat: "1,200+ waitlist signups in 10 days",
    featured: true,
    order: 1,
  },
  {
    _id: "p-the-perfect-frame",
    title: "The Perfect Frame",
    slug: "the-perfect-frame",
    category: "Web design",
    color: "#15bf5f",
    subtitle: "A sleek, responsive website for a mobile app development company.",
    description:
      "The Perfect Frame is a boutique eyewear brand specializing in handcrafted, design-forward glasses. They needed a visual identity and online experience that would reflect modern, minimalist ethos.",
    heroImage: "w08JBQPFYIq2vr4OfcD9W6vxEug_cb89.jpeg",
    client: "AppFlow, a mobile app development company",
    industry: "Mobile",
    year: "2025",
    duration: "5 weeks",
    objective:
      "To create a refined brand system and e-commerce platform that communicates quality, design sensibility, and trust — helping The Perfect Frame attract a growing base of design-conscious customers both online and in-store.",
    challenge:
      "The brand had strong offline roots but lacked a cohesive digital presence. Its visuals didn't reflect the premium quality of the products, and the website experience failed to engage or convert users.",
    result:
      "The new identity system brought clarity and polish to the brand. With a sleek, modern layout and a seamless user experience, the redesigned e-commerce site led to a 41% increase in online sales within 60 days.",
    resultStat: "41% increase in online sales within 60 days",
    featured: true,
    order: 2,
  },
  {
    _id: "p-spreading-the-word",
    title: "Spreading the Word",
    slug: "spreading-the-word",
    category: "Marketing",
    color: "#f5c433",
    subtitle: "Comprehensive digital platform for a modern shopping mall.",
    description:
      "Spreading the Word is a mission-driven nonprofit dedicated to improving literacy access for underserved communities. With a growing reach and new funding opportunities, they needed a clearer digital presence.",
    heroImage: "2nWXrWvPxxMHSpsOkNYf8KjzP7Q_6091.jpeg",
    client: "UrbanSquare, a modern shopping mall",
    industry: "Shopping Mall",
    year: "2025",
    duration: "3 weeks",
    objective:
      "To redesign the organization's visual identity and website to better reflect its mission, tell powerful stories, and make it easier for supporters to engage, donate, and get involved.",
    challenge:
      "The previous brand visuals felt dated and inconsistent, making it hard to connect with modern audiences. Their website had unclear navigation, scattered messaging, and no clear donation funnel.",
    result:
      "The rebrand brought renewed energy to the nonprofit's mission. Website traffic increased by 48% in the first three months, and monthly donations grew by 22%. The new identity also helped secure two new institutional partners.",
    resultStat: "48% web traffic increase, 22% donation growth",
    featured: true,
    order: 3,
  },
  {
    _id: "p-fresh-beginnings",
    title: "Fresh Beginnings",
    slug: "fresh-beginnings",
    category: "Branding",
    color: "#333",
    subtitle: "Contemporary brand identity for a forward-thinking art gallery.",
    description:
      "Fresh Beginnings is a plant-based snack brand rooted in simplicity, wellness, and sustainability. As they prepared for a national launch, they needed a brand presence that would reflect their values.",
    heroImage: "z3w3mzmmWHurhiPeiQFkXc5XPgU_acaf.jpeg",
    client: "Canvas Collective, an emerging art gallery",
    industry: "Art & Culture",
    year: "2025",
    duration: "6 weeks",
    objective:
      "To reimagine the Fresh Beginnings brand from the ground up — including strategy, visual identity, packaging, and website — creating a cohesive experience that connects with conscious consumers.",
    challenge:
      "Their original branding lacked focus and failed to express the emotional and ethical values behind the product. The team needed to bridge the gap between healthy and approachable, while building a scalable visual system.",
    result:
      "Post-launch, the rebrand received glowing feedback from customers and retail buyers alike. Web traffic more than doubled in the first 30 days, and the packaging redesign led to a 27% increase in wholesale inquiries.",
    resultStat: "2x web traffic, 27% wholesale inquiry increase",
    featured: true,
    order: 4,
  },
  {
    _id: "p-vistahaven",
    title: "VistaHaven",
    slug: "vistahaven",
    category: "Web design",
    color: "#15bf5f",
    subtitle: "A modern, responsive template for showcasing premium real estate listings.",
    description:
      "VistaHaven is a clean and conversion-focused real estate web template designed for agents, agencies, and developers looking to showcase properties online.",
    heroImage: "RzBOpbFyAywEXNkFbMTKVhq44_5998.jpg",
    client: "VistaHaven",
    industry: "Real Estate",
    year: "2025",
    duration: "2 weeks",
    objective:
      "To create a high-end yet easy-to-edit website template that helps real estate professionals present listings effectively, drive inquiries, and reinforce trust through modern visual design.",
    challenge:
      "Many existing real estate templates are cluttered or outdated, lacking mobile optimization and visual appeal. VistaHaven needed to stand out with refined typography and smooth layout structure.",
    result:
      "VistaHaven became a top-performing template for real estate creatives. Its modular system allows users to remix and adapt layouts with ease, while the design system ensures consistent styling across property types.",
    resultStat: "Top-performing real estate template",
    featured: false,
    order: 5,
  },
  {
    _id: "p-kindred-space",
    title: "Kindred Space",
    slug: "kindred-space",
    category: "Development",
    color: "#f55733",
    subtitle: "Custom CMS-powered website for a boutique coworking space brand.",
    description:
      "Kindred is a boutique coworking space designed for creatives, freelancers, and small teams. With new locations opening across the city, they needed a modern site to showcase spaces and manage bookings.",
    heroImage: "NbFTTP3LTcQw2s8139xTJnscc_190a.jpeg",
    client: "Kindred",
    industry: "Coworking / Real Estate",
    year: "2025",
    duration: "6 weeks",
    objective:
      "To build a responsive, CMS-powered website with booking integration, location pages, and community blog capabilities.",
    challenge:
      "Kindred wanted a highly visual layout to show off their interiors, but also needed smooth backend management for content and events — all without a large tech team.",
    result:
      "The site launch aligned with the opening of their second location, helping drive 85% of early memberships online. The team now manages updates independently through the CMS, saving hours per week.",
    resultStat: "85% of memberships driven online",
    featured: false,
    order: 6,
  },
  {
    _id: "p-glow-theory",
    title: "Glow Theory",
    slug: "glow-theory",
    category: "Branding",
    color: "#f5c433",
    subtitle: "Brand identity for a wellness brand focused on skincare and inner glow.",
    description:
      "Glow Theory is a modern skincare and wellness brand blending science-backed formulas with a minimalist lifestyle. They needed a cohesive visual identity that resonated with a design-savvy audience.",
    heroImage: "PF25XS5yYHguqGbVYQvOMwsfKj8_93f6.jpg",
    client: "Glow Theory",
    industry: "Beauty & Wellness",
    year: "2025",
    duration: "5 weeks",
    objective:
      "To build a complete brand identity — including logo, typography, packaging, and tone of voice — that communicates clarity, calm, and credibility across all channels.",
    challenge:
      "With a saturated beauty market, the challenge was to create a distinctive visual system that didn't rely on typical clean beauty clichés, while still evoking trust and purity.",
    result:
      "The new identity positioned Glow Theory as a standout in the emerging wellness category. Product pre-orders exceeded expectations by 45%, and the brand received organic press coverage from two leading lifestyle magazines.",
    resultStat: "45% above-target pre-orders",
    featured: false,
    order: 7,
  },
  {
    _id: "p-built-to-last",
    title: "Built to Last",
    slug: "built-to-last",
    category: "Development",
    color: "#15bf5f",
    subtitle: "Robust scalable platform for a CRM company's user experience.",
    description:
      "Built to Last is a heritage-inspired apparel brand that celebrates craftsmanship, durability, and timeless style. They needed a refreshed identity and e-commerce experience.",
    heroImage: "ulKDNEgiDhhUyFNYTa4R0eyWjdE_4879.jpeg",
    client: "FlowSync, a CRM software company",
    industry: "CRM / Enterprise",
    year: "2025",
    duration: "6 weeks",
    objective:
      "To elevate the brand's visual language and online store by modernizing its identity system, strengthening storytelling, and creating an intuitive shopping experience that highlights quality and heritage.",
    challenge:
      "The brand's previous identity lacked cohesion across digital and physical touchpoints. Their website felt outdated and didn't convey the story or value of their products.",
    result:
      "The refreshed identity and custom-built website helped reintroduce the brand to a new generation of consumers. Online sales increased by 35% within two months, and several stockists reached out for wholesale partnerships.",
    resultStat: "35% online sales increase in 2 months",
    featured: false,
    order: 8,
  },
];

// ---------------------------------------------------------------------------
// SERVICES  (4)
// ---------------------------------------------------------------------------
const services = [
  {
    _id: "s-branding",
    order: 1,
    title: "Branding & Print Design",
    subtitle: "Identity & Production",
    color: "#f55733",
    desc: "Brand identity built to work — from logo and visual systems to print-ready production. Deep knowledge of printing rules means what I design can actually be made.",
    skills: ["Logo Design", "Brand Strategy", "Visual Identity", "Print Production", "Product Design"],
    iconName: "branding",
  },
  {
    _id: "s-web",
    order: 2,
    title: "Web Design & UI/UX",
    subtitle: "Interface & Experience",
    color: "#15bf5f",
    desc: "Human-centered interfaces that balance beauty with usability. Research, wireframes, prototypes — every pixel has a purpose and every interaction feels natural.",
    skills: ["UX Research", "Wireframing", "Prototyping", "Responsive Design", "Design Systems"],
    iconName: "web",
  },
  {
    _id: "s-dev",
    order: 3,
    title: "Full-Stack Development",
    subtitle: "Build & Deploy",
    color: "#5b7cfa",
    desc: "From concept to deployed product. I build responsive frontends, robust backends, and everything in between — clean code optimized for performance, scale, and maintainability.",
    skills: ["React / Next.js", "Node.js", "REST APIs", "Database Design", "Performance"],
    iconName: "dev",
  },
  {
    _id: "s-growth",
    order: 4,
    title: "Growth Marketing",
    subtitle: "Strategy & Execution",
    color: "#f5c433",
    desc: "Data-informed brand growth that connects creative execution with measurable results. SEO, social, email, and full-funnel strategy — optimized and iterated continuously.",
    skills: ["Growth Strategy", "SEO", "Social Media", "Email Campaigns", "Analytics"],
    iconName: "growth",
  },
];

// ---------------------------------------------------------------------------
// POSTS  (3)
// ---------------------------------------------------------------------------
const posts = [
  {
    _id: "post-ai-workflows",
    title: "How AI Is Reshaping Creative Workflows and What It Means for Marketers",
    slug: "the-future-of-ai-in-digital-marketing",
    date: "2025-05-05",
    category: "Insights",
    color: "#f55733",
    excerpt:
      "Artificial intelligence is shifting how creative and marketing teams operate — from asset generation to campaign optimization. Here's what's changing and how to stay ahead.",
    body: [
      {
        _type: "block",
        style: "normal",
        _key: "b1",
        markDefs: [],
        children: [
          {
            _type: "span",
            text: "Artificial intelligence is no longer a novelty in creative workflows — it's becoming the default layer underneath how teams ideate, produce, and optimize.",
            marks: [],
            _key: "s1",
          },
        ],
      },
      {
        _type: "block",
        style: "h2",
        _key: "b2",
        markDefs: [],
        children: [{ _type: "span", text: "From prompt to pipeline", marks: [], _key: "s2" }],
      },
      {
        _type: "block",
        style: "normal",
        _key: "b3",
        markDefs: [],
        children: [
          {
            _type: "span",
            text: "The teams seeing the biggest gains aren't just using AI to type a prompt. They're building repeatable pipelines — structured inputs, defined outputs, and human review at every stage.",
            marks: [],
            _key: "s3",
          },
        ],
      },
      {
        _type: "block",
        style: "normal",
        _key: "b4",
        markDefs: [],
        children: [
          {
            _type: "span",
            text: "For marketers, that means treating AI as a collaborator rather than a replacement: let it handle volume and variation, while you own the strategy, taste, and final judgment.",
            marks: [],
            _key: "s4",
          },
        ],
      },
    ],
  },
  {
    _id: "post-ai-pipeline",
    title: "From Prompt to Pipeline: Building Real AI Workflows in Marketing",
    slug: "the-role-of-artificial-intelligence-in-modern-digital-marketing",
    date: "2025-05-05",
    category: "Insights",
    color: "#5b7cfa",
    excerpt:
      "A prompt is a one-off. A pipeline is a system. Here's a practical framework for turning scattered AI experiments into dependable marketing workflows.",
    body: [
      {
        _type: "block",
        style: "normal",
        _key: "b1",
        markDefs: [],
        children: [
          {
            _type: "span",
            text: "Most teams are stuck at 'AI demos well but doesn't ship.' The difference between a novelty and a workflow is whether the human handoff is defined.",
            marks: [],
            _key: "s1",
          },
        ],
      },
      {
        _type: "block",
        style: "h2",
        _key: "b2",
        markDefs: [],
        children: [{ _type: "span", text: "Define the handoff", marks: [], _key: "s2" }],
      },
      {
        _type: "block",
        style: "normal",
        _key: "b3",
        markDefs: [],
        children: [
          {
            _type: "span",
            text: "A reliable AI workflow specifies: the source material, the model + prompt, the review checklist, and the fallback when output misses the mark. Build those four and you have a pipeline.",
            marks: [],
            _key: "s3",
          },
        ],
      },
    ],
  },
  {
    _id: "post-creative-growth",
    title: "Bridging the Gap Between Creative Development and Growth Strategy",
    slug: "top-digital-marketing-trends-for-2025",
    date: "2025-05-03",
    category: "Marketing",
    color: "#15bf5f",
    excerpt:
      "The most interesting marketing work happens where creative instinct meets measurable growth. Here's how to close the gap between the two disciplines.",
    body: [
      {
        _type: "block",
        style: "normal",
        _key: "b1",
        markDefs: [],
        children: [
          {
            _type: "span",
            text: "Creative teams and growth teams often speak different languages. One thinks in brand and emotion, the other in funnels and conversion rates. The best organizations make both work together.",
            marks: [],
            _key: "s1",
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
            text: "The strategy: creative owns the message, growth owns the measurement, and leadership insists that both sit in the same room from day one — not after the campaign launches.",
            marks: [],
            _key: "s2",
          },
        ],
      },
    ],
  },
];

// ---------------------------------------------------------------------------
async function main() {
  const docs = [
    ...projects.map((p) => ({
      _id: p._id,
      _type: "project",
      ...p,
      // heroImage: convert local filename (in seed data) into a Sanity asset ref
      heroImage: {
        _type: "image",
        asset: { _type: "reference", _ref: heroAssets[p.slug] },
      },
      slug: { _type: "slug", current: p.slug },
    })),
    ...services.map((s) => ({ _id: s._id, _type: "service", ...s })),
    ...posts.map((p) => ({
      _id: p._id,
      _type: "post",
      ...p,
      slug: { _type: "slug", current: p.slug },
    })),
  ];

  console.log(`Seeding ${docs.length} documents…`);
  for (const doc of docs) {
    await client.createOrReplace(doc);
    console.log(`  ✓ ${doc._type}: ${doc.title ?? doc._id}`);
  }
  console.log("Done.");
}

main().catch((err) => {
  console.error("Seed failed:", err.message);
  process.exit(1);
});
