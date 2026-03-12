import { createClient } from "next-sanity";
import { sanityEnabled, sanityEnv } from "@/lib/sanity/env";

export function getSanityClient(preview = false) {
  if (!sanityEnabled) {
    return null;
  }

  return createClient({
    projectId: sanityEnv.projectId,
    dataset: sanityEnv.dataset,
    apiVersion: sanityEnv.apiVersion,
    useCdn: !preview,
    perspective: preview ? "previewDrafts" : "published",
    token: preview ? sanityEnv.readToken : undefined,
    stega: false,
  });
}
