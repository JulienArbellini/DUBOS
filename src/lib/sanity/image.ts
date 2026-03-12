import imageUrlBuilder from "@sanity/image-url";
import { sanityEnv, sanityEnabled } from "@/lib/sanity/env";

const builder =
  sanityEnabled && sanityEnv.projectId && sanityEnv.dataset
    ? imageUrlBuilder({
        projectId: sanityEnv.projectId,
        dataset: sanityEnv.dataset,
      })
    : null;

export function urlForImage(source: unknown) {
  if (!builder || !source) {
    return undefined;
  }

  return builder.image(source).auto("format").fit("max");
}
