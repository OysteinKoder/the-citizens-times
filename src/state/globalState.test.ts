import { describe, expect, it, vi } from "vitest";

describe("saveInLocalS", () => {
  it("writes JSON under the key", async () => {
    const store: Record<string, string> = {};
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => store[key] ?? null,
      setItem: (key: string, value: string) => {
        store[key] = value;
      },
    });
    const { saveInLocalS } = await import("./globalState");
    saveInLocalS("testKey", { a: 1 });
    expect(store["testKey"]).toBe('{"a":1}');
  });
});
