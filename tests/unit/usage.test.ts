import { beforeEach, describe, expect, it, vi } from "vitest";

class MemStorage {
  private m = new Map<string, string>();
  getItem(k: string) { return this.m.has(k) ? this.m.get(k)! : null; }
  setItem(k: string, v: string) { this.m.set(k, String(v)); }
  removeItem(k: string) { this.m.delete(k); }
  clear() { this.m.clear(); }
}

beforeEach(() => {
  vi.resetModules();
  vi.stubGlobal("window", { dispatchEvent: () => true });
  vi.stubGlobal("localStorage", new MemStorage());
  vi.stubGlobal("sessionStorage", new MemStorage());
});

describe("usage counts", () => {
  it("counts an open and a finish once, and stores nothing else", async () => {
    const usage = await import("@/lib/usage");
    const token = usage.usageToken("school");
    usage.markSessionOpened(token);
    usage.markSessionOpened(token);
    usage.markSessionFinished(token);
    usage.markSessionFinished(token);
    expect(usage.loadUsage()).toEqual({ opened: 1, finished: 1 });
    const raw = JSON.parse(localStorage.getItem("wondrix-usage") || "{}") as Record<string, unknown>;
    expect(Object.keys(raw).sort()).toEqual(["finished", "opened"]);
    expect(JSON.stringify(raw)).not.toMatch(/name|chat|answer|skill/i);
  });

  it("counts a second visit separately", async () => {
    const usage = await import("@/lib/usage");
    usage.markSessionOpened(usage.usageToken("wonder"));
    usage.markSessionOpened(usage.usageToken("radar"));
    expect(usage.loadUsage().opened).toBe(2);
    expect(usage.loadUsage().finished).toBe(0);
  });
});
