import { META_BLOCK_TYPES } from "./metaBlocks";

// The post form has no separate field inputs; ingress, tags and location
// live in dedicated blocks inside the story editor and are pulled out here
// at submit time. Meta blocks are stripped from the saved story content.
const MAX_INGRESS = 250;
const MAX_TAGS = 8;

type MetaBlock = { type: string; props?: Record<string, string> };

export type PostMeta = {
  ingress: string;
  tags: string[];
  country: string;
  state: string;
  city: string;
  story: any[];
};

export const extractMeta = (content: any[]): PostMeta => {
  const blocks = content as MetaBlock[];
  const ingress = blocks.find((b) => b.type === "ingress");
  const tags = blocks.find((b) => b.type === "postTags");
  const location = blocks.find((b) => b.type === "postLocation");
  return {
    ingress: (ingress?.props?.text ?? "").trim().slice(0, MAX_INGRESS),
    tags: (tags?.props?.tags ?? "")
      .split(",")
      .filter(Boolean)
      .slice(0, MAX_TAGS),
    country: location?.props?.country ?? "",
    state: location?.props?.state ?? "",
    city: location?.props?.city ?? "",
    story: blocks.filter((b) => !META_BLOCK_TYPES.includes(b.type)),
  };
};
