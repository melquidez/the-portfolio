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

async function uploadImage(filename, contentType = "image/jpeg") {
  const filePath = path.join(ASSETS, filename);
  if (!fs.existsSync(filePath)) {
    console.warn(`  ! missing image: ${filename}`);
    return null;
  }
  const buffer = fs.readFileSync(filePath);
  const asset = await client.assets.upload("image", buffer, { filename, contentType });
  console.log(`  uploaded ${filename} -> ${asset._id}`);
  return { _type: "image", asset: { _type: "reference", _ref: asset._id } };
}

async function main() {
  console.log("=== Uploading How-We-Work step images ===");
  const s1img = await uploadImage("GIMRdH8dZSD3uPWu3xwSWnyRJY.jpg");
  const s2img = await uploadImage("PQ0CdHcvW9qzllrrn2lyBWphgQ.jpg");
  const s3img = await uploadImage("TpZ2CrtmA37AVPZojolRnAczbQ8.jpg");
  const s4img = await uploadImage("MlufJeWUmaLTDOPjyglgkEbHdQ.jpg");
  const s5img = await uploadImage(
    "xmKml0E7v2iBI4zbbj0yVccaQwg_2463.jpeg",
    "image/jpeg"
  );

  console.log("\n=== Creating howWeWork doc ===");
  const doc = {
    _id: "howWeWork",
    _type: "howWeWork",
    label: "How We Work",
    heading: "Strategic Steps to Impactful Results",
    subheading:
      "From initial conversation to long-term success — our proven process ensures every project is built on strategy, creativity, and precision.",
    steps: [
      {
        _key: "step1",
        number: "01",
        title: "Listening to Your Vision",
        description:
          "Every great project starts with a conversation. We sit down with you to understand your goals, audience, and expectations — ensuring our creative direction aligns perfectly with your vision before any design work begins.",
        details: [
          "In-depth discovery session",
          "Goal alignment workshop",
          "Audience & market analysis",
        ],
        accent: "#f55733",
        image: s1img,
      },
      {
        _key: "step2",
        number: "02",
        title: "Planning with Purpose",
        description:
          "Strategy comes before creativity. We analyze market trends, study competitors, and identify opportunities to craft a roadmap that gives your project the strongest possible foundation.",
        details: [
          "Competitive landscape review",
          "Strategic roadmap drafting",
          "Milestone & timeline planning",
        ],
        accent: "#15bf5f",
        image: s2img,
      },
      {
        _key: "step3",
        number: "03",
        title: "Visualizing Your Ideas",
        description:
          "Concepts become tangible. Our design team transforms strategic insights into user-friendly, visually compelling solutions — iterating on wireframes, mockups, and prototypes until every pixel tells your story.",
        details: [
          "Wireframing & prototyping",
          "Visual identity exploration",
          "Iterative feedback loops",
        ],
        accent: "#5b7cfa",
        image: s3img,
      },
      {
        _key: "step4",
        number: "04",
        title: "Bringing It to Life",
        description:
          "Design meets engineering. Using cutting-edge technologies, we build and implement your project with precision — clean code, responsive layouts, and performance optimizations baked in from day one.",
        details: [
          "Front-end & back-end development",
          "Performance optimization",
          "Cross-platform testing",
        ],
        accent: "#f5c433",
        image: s4img,
      },
      {
        _key: "step5",
        number: "05",
        title: "Delivering Success",
        description:
          "Launch is just the beginning. We ensure a seamless deployment, provide thorough documentation, and offer ongoing support — because your long-term success is our true measure of a job well done.",
        details: [
          "Seamless deployment & launch",
          "Staff training & documentation",
          "Ongoing support & optimization",
        ],
        accent: "#a855f7",
        image: s5img,
      },
    ],
  };

  await client.createOrReplace(doc);
  console.log("howWeWork doc created/updated");
  console.log("\n=== Done ===");
}

main().catch((e) => {
  console.error("FAILED:", e.message);
  process.exit(1);
});
