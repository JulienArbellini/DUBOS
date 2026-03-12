"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schema } from "./src/sanity/schemaTypes";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || process.env.SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || process.env.SANITY_DATASET;

export default defineConfig({
  name: "default",
  title: "Antoine Dubos Studio",
  projectId: projectId || "missing-project-id",
  dataset: dataset || "production",
  basePath: "/studio",
  plugins: [structureTool(), visionTool()],
  schema,
});
