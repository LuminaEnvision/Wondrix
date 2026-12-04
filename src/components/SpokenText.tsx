"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { estimateLineMs } from "@/lib/syllables";
import { getServerSpeech, getSpeech, subscribeSpeech } from "@/lib/voice";

function wordsOf(text: string): string[] {
  return text.trim().split(/\s+/).filter(Boolean);
}

function wordIndexAtChar(text: string, charIndex: number): number {
  const words = wordsOf(text);
  if (!words.length) return -1;
  let pos = 0;
  for (let i = 0; i < words.length; i++) {
    const start = text.indexOf(words[i]!, pos);
    if (start < 0) continue;
    const end = start + words[i]!.length;
    if (charIndex < end) return i;
    pos = end;
  }
  return words.length - 1;
}

/** Longer words keep the highlight longer (matches how TTS spends time). */
function wordIndexAtProgress(text: string, ratio: number): number {
  const words = wordsOf(text);
  if (!words.length) return -1;
  const r = Math.min(1, Math.max(0, ratio));
  if (r >= 0.999) return words.length - 1;
  const weights = words.map((w) => Math.max(2, w.replace(/[^\p{L}\p{N}]/gu, "").length || 1));
  const total = weights.reduce((a, b) => a + b, 0);
  let cursor = r * total;
  for (let i = 0; i < words.length; i++) {
    cursor -= weights[i]!;
    if (cursor <= 0) return i;
  }
  return words.length - 1;
}

/**
 * Karaoke highlight matched to Wondrix voice:
 * prefer real audio progress / speech boundaries; only then a timed estimate.
 */
export function SpokenText({
  id,
  text,
  className = "",
}: {
  id: string;
  text: string;
  className?: string;
}) {
  const speech = useSyncExternalStore(subscribeSpeech, getSpeech, getServerSpeech);
  const mine = speech.state === "speaking" && speech.id === id;
  const words = wordsOf(text);
  const startedAt = mine ? speech.startedAt : 0;
  const runKey = mine ? `${id}:${startedAt}` : "";
  const [elapsed, setElapsed] = useState(0);
  const [activeRun, setActiveRun] = useState("");

  if (runKey !== activeRun) {
    setActiveRun(runKey);
    setElapsed(0);
  }

  // Clock for timed fallback when the engine has not reported progress yet.
  useEffect(() => {
    if (!runKey || !startedAt) return;
    const timer = window.setInterval(() => {
      setElapsed(Date.now() - startedAt);
    }, 80);
    return () => window.clearInterval(timer);
  }, [runKey, startedAt]);

  let idx = -1;
  if (mine && words.length > 0) {
    if (speech.charIndex != null) {
      idx = wordIndexAtChar(text, speech.charIndex);
    } else if (speech.progress > 0.002) {
      idx = wordIndexAtProgress(text, speech.progress);
    } else if (elapsed > 500) {
      const est = estimateLineMs(text, 1);
      idx = wordIndexAtProgress(text, Math.min(0.98, Math.max(0, (elapsed - 200) / est)));
    } else {
      idx = 0;
    }
  }

  return (
    <p dir="auto" className={className}>
      {words.map((w, i) => (
        <span
          key={`${i}-${w}`}
          className={
            i === idx
              ? "rounded bg-[color-mix(in_srgb,var(--world-accent)_28%,transparent)] px-0.5 font-bold"
              : i < idx
                ? "opacity-80"
                : undefined
          }
        >
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
