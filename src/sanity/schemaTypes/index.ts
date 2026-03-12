import { type SchemaTypeDefinition } from "sanity";
import { bioPage } from "./bioPage";
import { blogPost } from "./blogPost";
import { contactSettings } from "./contactSettings";
import { globalSettings } from "./globalSettings";
import { homePage } from "./homePage";
import { musicTrack } from "./musicTrack";
import { portfolioItem } from "./portfolioItem";
import { servicesPage } from "./servicesPage";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    globalSettings,
    homePage,
    bioPage,
    servicesPage,
    portfolioItem,
    musicTrack,
    blogPost,
    contactSettings,
  ],
};
