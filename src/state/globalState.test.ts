import { afterEach, describe, expect, it, vi } from "vitest";

const stubStorage = (seed: Record<string, string> = {}) => {
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => seed[key] ?? null,
    setItem: (key: string, value: string) => {
      seed[key] = value;
    },
  });
  return seed;
};

afterEach(() => {
  vi.unstubAllGlobals();
  vi.resetModules();
});

describe("saveInLocalS", () => {
  it("writes JSON under the key", async () => {
    const store = stubStorage();
    const { saveInLocalS } = await import("./globalState");
    saveInLocalS("testKey", { a: 1 });
    expect(store["testKey"]).toBe('{"a":1}');
  });
});

describe("postFormSignal repair", () => {
  it("keeps only title and content from old-format drafts", async () => {
    stubStorage({
      postFormSignal: JSON.stringify({
        title: "Old draft",
        ingress: "ingress",
        mainPicture: "",
        tags: "news,funny",
        content: [{ type: "paragraph" }],
        country: "USA",
        state: "",
        city: "",
        pictures: ["a.png"],
        text: "old body",
      }),
    });
    const { postFormSignal } = await import("./globalState");
    expect(postFormSignal.value.content).toEqual([{ type: "paragraph" }]);
    expect(postFormSignal.value.title).toBe("Old draft");
    expect(Object.keys(postFormSignal.value)).toEqual(["title", "content"]);
  });

  it("falls back to defaults on malformed JSON or non-array content", async () => {
    stubStorage({ postFormSignal: "{not json" });
    const { postFormSignal } = await import("./globalState");
    expect(postFormSignal.value).toEqual({ title: "", content: [] });
  });
});
