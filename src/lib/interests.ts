import type { MessageKey } from "./i18n";
import type { AgeMode } from "./types";
import type { TopicId } from "./topic-seeds";

export type Interest = {
  id: TopicId;
  label: MessageKey;
  art: string;
  tone: string;
};

/** Full catalog — Wonder carousel shows a slice by age mode. */
export const ALL_INTERESTS: readonly Interest[] = [
  { id: "dinosaurs", label: "interest.dinosaurs", art: "/art/topics/dinosaurs.svg", tone: "dinosaurs" },
  { id: "life", label: "interest.life", art: "/art/topics/living.svg", tone: "life" },
  { id: "earth", label: "interest.earth", art: "/art/topics/earth.svg", tone: "earth" },
  { id: "sky", label: "interest.sky", art: "/art/topics/astronomy.svg", tone: "sky" },
  { id: "body", label: "interest.body", art: "/art/topics/body.svg", tone: "body" },
  { id: "robots", label: "interest.robots", art: "/art/topics/robots.svg", tone: "robots" },
  { id: "physics", label: "interest.physics", art: "/art/topics/physics.svg", tone: "physics" },
  { id: "chemistry", label: "interest.chemistry", art: "/art/topics/chemistry.svg", tone: "chemistry" },
  { id: "ocean", label: "interest.ocean", art: "/art/topics/ocean.svg", tone: "ocean" },
  { id: "inventions", label: "interest.inventions", art: "/art/topics/inventions.svg", tone: "inventions" },
  { id: "code", label: "interest.code", art: "/art/topics/code.svg", tone: "code" },
] as const;

const BY_MODE: Record<AgeMode, readonly TopicId[]> = {
  little: ["dinosaurs", "life", "earth"],
  explorer: ["sky", "body", "robots", "physics", "chemistry"],
  teen: ["physics", "chemistry", "inventions", "code", "ocean", "sky"],
};

export function interestsForAgeMode(mode: AgeMode): Interest[] {
  const ids = BY_MODE[mode] ?? BY_MODE.explorer;
  return ids
    .map((id) => ALL_INTERESTS.find((item) => item.id === id))
    .filter((item): item is Interest => Boolean(item));
}

export function interestById(id: string | null | undefined): Interest | null {
  if (!id) return null;
  return ALL_INTERESTS.find((item) => item.id === id) ?? null;
}
