const apiVersion = process.env.SANITY_API_VERSION || "2025-01-01";

export const sanityEnv = {
  projectId: process.env.SANITY_PROJECT_ID,
  dataset: process.env.SANITY_DATASET,
  apiVersion,
  readToken: process.env.SANITY_READ_TOKEN,
  previewSecret: process.env.SANITY_PREVIEW_SECRET,
};

export const sanityEnabled =
  Boolean(sanityEnv.projectId) && Boolean(sanityEnv.dataset);
