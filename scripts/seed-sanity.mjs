import fs from "node:fs";
import path from "node:path";
import { createClient } from "@sanity/client";

const projectId = process.env.SANITY_PROJECT_ID;
const dataset = process.env.SANITY_DATASET;
const token = process.env.SANITY_WRITE_TOKEN;

if (!projectId || !dataset || !token) {
  console.error(
    "Missing SANITY_PROJECT_ID, SANITY_DATASET or SANITY_WRITE_TOKEN environment variables.",
  );
  process.exit(1);
}

const seedPath = path.join(process.cwd(), "sanity", "seed", "seed.json");
const docs = JSON.parse(fs.readFileSync(seedPath, "utf8"));

const client = createClient({
  projectId,
  dataset,
  token,
  apiVersion: process.env.SANITY_API_VERSION || "2025-01-01",
  useCdn: false,
});

for (const doc of docs) {
  await client.createOrReplace(doc);
  console.log(`Upserted ${doc._type} (${doc._id})`);
}

console.log(`Seed completed with ${docs.length} documents.`);
