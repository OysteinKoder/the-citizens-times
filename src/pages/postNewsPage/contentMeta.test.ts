import { describe, expect, it } from "vitest";
import { extractMeta } from "./contentMeta";

const para = (text: string) => ({
  type: "paragraph",
  props: {},
  content: [{ type: "text", text }],
});

describe("extractMeta", () => {
  it("pulls ingress, tags and location from the meta blocks", () => {
    const meta = extractMeta([
      para("Body text."),
      { type: "ingress", props: { text: "  The summary.  " } },
      { type: "postTags", props: { tags: "news,funny" } },
      {
        type: "postLocation",
        props: { country: "USA", state: "TX", city: "Austin" },
      },
    ]);
    expect(meta.ingress).toBe("The summary.");
    expect(meta.tags).toEqual(["news", "funny"]);
    expect(meta.country).toBe("USA");
    expect(meta.state).toBe("TX");
    expect(meta.city).toBe("Austin");
  });

  it("strips meta blocks from the saved story", () => {
    const meta = extractMeta([
      para("Body."),
      { type: "ingress", props: { text: "x" } },
      { type: "postTags", props: { tags: "a" } },
    ]);
    expect(meta.story).toEqual([para("Body.")]);
  });

  it("falls back to empty values when no meta blocks exist", () => {
    const meta = extractMeta([para("Only a story.")]);
    expect(meta).toEqual({
      ingress: "",
      tags: [],
      country: "",
      state: "",
      city: "",
      story: [para("Only a story.")],
    });
    expect(extractMeta([]).story).toEqual([]);
  });

  it("caps ingress at 250 chars and tags at 8", () => {
    const meta = extractMeta([
      { type: "ingress", props: { text: "x".repeat(300) } },
      {
        type: "postTags",
        props: {
          tags: Array.from({ length: 12 }, (_, i) => `t${i}`).join(","),
        },
      },
    ]);
    expect(meta.ingress).toHaveLength(250);
    expect(meta.tags).toHaveLength(8);
  });
});
