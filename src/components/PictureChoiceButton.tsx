"use client";

import type { MouseEvent } from "react";
import { ChoiceIcon } from "@/components/ChoiceIcon";
import { choiceArt } from "@/lib/choice-art";
import { useLang, useT } from "@/lib/use-client-state";
import { speak, unlockAudio } from "@/lib/voice";

/**
 * Picture-first answer: branded SVG icon, optional short label,
 * and a Listen control that speaks without selecting.
 */
export function PictureChoiceButton({
  id,
  label,
  index = 0,
  onChoose,
  disabled = false,
  dashed = false,
  caution = false,
  selected = false,
  toneClassName,
}: {
  id: string;
  label: string;
  index?: number;
  onChoose: () => void;
  disabled?: boolean;
  dashed?: boolean;
  caution?: boolean;
  selected?: boolean;
  toneClassName?: string;
}) {
  const tr = useT();
  const lang = useLang();
  const art = choiceArt(label, index);

  async function play(e: MouseEvent) {
    e.stopPropagation();
    e.preventDefault();
    if (disabled) return;
    await unlockAudio();
    speak(label, { id: `choice-play-${id}`, lang });
  }

  return (
    <div
      className={`flex min-h-20 items-stretch gap-2 rounded-[1.5rem] border-2 shadow-[var(--shadow-card)] ${
        caution
          ? "border-[#d64545] bg-[color-mix(in_srgb,#e23b3b_18%,var(--world-surface))]"
          : `bg-[var(--world-surface)] ${dashed ? "border-dashed border-stroke" : "border-stroke"}`
      } ${selected ? "ring-2 ring-[var(--world-accent)]" : ""} ${toneClassName ?? ""}`}
    >
      <button
        type="button"
        data-testid="choice"
        disabled={disabled}
        onClick={onChoose}
        aria-label={label}
        className="wx-tap flex min-w-0 flex-1 items-center gap-3 px-3 py-3 text-start disabled:opacity-60"
      >
        <span
          className="inline-flex size-16 shrink-0 items-center justify-center rounded-2xl bg-[#FFF8EE] text-[#14353A] ring-1 ring-[#14353A]/15"
          aria-hidden
        >
          <ChoiceIcon
            name={art.icon}
            caption={art.caption}
            className="size-12"
          />
        </span>
        <span className="line-clamp-2 text-lg font-bold uppercase tracking-wide text-[var(--world-ink)]">
          {label}
        </span>
      </button>
      <button
        type="button"
        disabled={disabled}
        onClick={(e) => void play(e)}
        aria-label={`${tr("common.playChoice")}: ${label}`}
        className="wx-tap flex w-14 shrink-0 items-center justify-center border-s border-stroke text-[var(--world-accent)] disabled:opacity-60"
      >
        <span className="text-2xl leading-none" aria-hidden>
          ▶
        </span>
      </button>
    </div>
  );
}
