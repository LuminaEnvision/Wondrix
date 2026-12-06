/**
 * Device totals for "did a family use Wondrix?".
 * Only two numbers. Never a name, a chat, or an answer.
 */
const KEY = "wondrix-usage";
const EVENT = "wondrix-usage";

export type UsageCounts = { opened: number; finished: number };

const EMPTY: UsageCounts = { opened: 0, finished: 0 };
let snapshot: UsageCounts = EMPTY;

function count(value: unknown): number {
  const n = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(n) || n <= 0) return 0;
  return Math.floor(n);
}

export function loadUsage(): UsageCounts {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "{}") as Partial<UsageCounts>;
    const next = { opened: count(raw.opened), finished: count(raw.finished) };
    if (snapshot.opened === next.opened && snapshot.finished === next.finished) return snapshot;
    snapshot = next;
    return snapshot;
  } catch {
    return EMPTY;
  }
}

function bump(field: keyof UsageCounts) {
  const cur = loadUsage();
  const next = { opened: cur.opened, finished: cur.finished, [field]: cur[field] + 1 };
  localStorage.setItem(KEY, JSON.stringify({ opened: next.opened, finished: next.finished }));
  snapshot = { opened: next.opened, finished: next.finished };
  window.dispatchEvent(new Event(EVENT));
}

function once(flag: string, field: keyof UsageCounts) {
  if (typeof window === "undefined" || !flag) return;
  if (sessionStorage.getItem(flag)) return;
  sessionStorage.setItem(flag, "1");
  bump(field);
}

/** One id per visit. The same id is used for opened and finished. Call from an effect or a click, not during render. */
export function usageToken(kind: "school" | "wonder" | "radar"): string {
  return `${kind}:${Date.now().toString(36)}:${Math.random().toString(36).slice(2, 8)}`;
}

export function ensureUsageToken(
  slot: { current: string },
  kind: "school" | "wonder" | "radar",
): string {
  if (!slot.current) slot.current = usageToken(kind);
  return slot.current;
}

export function markSessionOpened(token: string) {
  once(`wondrix-usage-open:${token}`, "opened");
}

export function markSessionFinished(token: string) {
  once(`wondrix-usage-done:${token}`, "finished");
}

export function subscribeUsage(onChange: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}
