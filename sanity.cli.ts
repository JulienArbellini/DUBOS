import { defineCliConfig } from "sanity/cli";

const projectId = process.env.SANITY_PROJECT_ID;
const dataset = process.env.SANITY_DATASET;

if (!projectId || !dataset) {
  throw new Error("SANITY_PROJECT_ID and SANITY_DATASET are required for Sanity CLI.");
}

export default defineCliConfig({
  api: {
    projectId,
    dataset,
  },
});
