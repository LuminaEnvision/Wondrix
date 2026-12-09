import type { SkillId } from "@/lib/types";

/**
 * One painted picture per skill. Filled shapes in the app palette,
 * so the cards do not share one math mark and one science mark.
 */
const MARKS: Record<SkillId, React.ReactNode> = {
  "measure-length": (
    <>
      <rect width="32" height="32" rx="8" fill="#1A6B8A" />
      <rect x="5" y="12" width="22" height="8" rx="2" fill="#FFF8EE" />
      <path d="M8 12v4M12 12v3M16 12v4M20 12v3M24 12v4" stroke="#1A6B8A" strokeWidth="1.4" />
    </>
  ),
  "halves-quarters": (
    <>
      <rect width="32" height="32" rx="8" fill="#E8913A" />
      <circle cx="16" cy="16" r="8" fill="#FFF8EE" />
      <path d="M16 8a8 8 0 0 1 0 16V8Z" fill="#F4E6C8" />
      <path d="M16 16h8a8 8 0 0 1-8 8V16Z" fill="#B85C38" />
      <path d="M16 8v16M16 16h8" stroke="#14353A" strokeWidth="1.2" />
    </>
  ),
  "add-within-100": (
    <>
      <rect width="32" height="32" rx="8" fill="#0F6B63" />
      <rect x="6" y="11" width="7" height="10" rx="2" fill="#F4E6C8" />
      <rect x="19" y="11" width="7" height="10" rx="2" fill="#FFF8EE" />
      <path d="M14.2 16h3.6M16 14.2v3.6" stroke="#E8913A" strokeWidth="1.8" strokeLinecap="round" />
    </>
  ),
  "shapes-angles": (
    <>
      <rect width="32" height="32" rx="8" fill="#6B4C9A" />
      <path d="M8 23 16 8l8 15H8Z" fill="#FFF8EE" />
      <path d="M16 18a5 5 0 0 1 4.2 2.2" stroke="#E8913A" strokeWidth="1.8" strokeLinecap="round" fill="none" />
    </>
  ),
  "multiply-basics": (
    <>
      <rect width="32" height="32" rx="8" fill="#B85C38" />
      <circle cx="11" cy="12" r="2.1" fill="#FFF8EE" />
      <circle cx="16.5" cy="12" r="2.1" fill="#F4E6C8" />
      <circle cx="11" cy="17.5" r="2.1" fill="#F4E6C8" />
      <circle cx="16.5" cy="17.5" r="2.1" fill="#FFF8EE" />
      <circle cx="22" cy="12" r="2.1" fill="#FFF8EE" />
      <circle cx="22" cy="17.5" r="2.1" fill="#F4E6C8" />
    </>
  ),
  "fractions-compare": (
    <>
      <rect width="32" height="32" rx="8" fill="#1A6B8A" />
      <rect x="6" y="8" width="20" height="6" rx="2" fill="#FFF8EE" />
      <rect x="6" y="8" width="10" height="6" rx="2" fill="#E8913A" />
      <rect x="6" y="18" width="20" height="6" rx="2" fill="#FFF8EE" />
      <rect x="6" y="18" width="5" height="6" rx="2" fill="#F4E6C8" />
    </>
  ),
  percentages: (
    <>
      <rect width="32" height="32" rx="8" fill="#0F6B63" />
      <circle cx="16" cy="16" r="8" fill="#FFF8EE" />
      <path d="M16 8a8 8 0 0 1 0 16V8Z" fill="#5FCFB0" />
      <circle cx="16" cy="16" r="2" fill="#14353A" />
    </>
  ),
  "algebra-intro": (
    <>
      <rect width="32" height="32" rx="8" fill="#E8913A" />
      <rect x="8" y="12" width="16" height="12" rx="2" fill="#FFF8EE" />
      <path d="M8 14.5 16 9l8 5.5" fill="#F4E6C8" />
      <circle cx="16" cy="18" r="2.2" fill="#E8913A" />
    </>
  ),
  "equations-linear": (
    <>
      <rect width="32" height="32" rx="8" fill="#1A6B8A" />
      <path d="M16 8v4" stroke="#FFF8EE" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M7 14h18" stroke="#FFF8EE" strokeWidth="2" strokeLinecap="round" />
      <rect x="6" y="14" width="7" height="6" rx="1.5" fill="#F4E6C8" />
      <rect x="19" y="14" width="7" height="6" rx="1.5" fill="#E8913A" />
      <path d="M16 20v5" stroke="#FFF8EE" strokeWidth="1.6" strokeLinecap="round" />
    </>
  ),
  "ratio-rate": (
    <>
      <rect width="32" height="32" rx="8" fill="#6B4C9A" />
      <rect x="6" y="14" width="6" height="10" rx="2" fill="#F4E6C8" />
      <rect x="14" y="9" width="6" height="15" rx="2" fill="#FFF8EE" />
      <rect x="22" y="17" width="4" height="7" rx="1.5" fill="#E8913A" />
    </>
  ),
  "stats-data": (
    <>
      <rect width="32" height="32" rx="8" fill="#0F6B63" />
      <rect x="6" y="18" width="5" height="8" rx="1.4" fill="#F4E6C8" />
      <rect x="13.5" y="12" width="5" height="14" rx="1.4" fill="#E8913A" />
      <rect x="21" y="8" width="5" height="18" rx="1.4" fill="#FFF8EE" />
    </>
  ),
  "living-things": (
    <>
      <rect width="32" height="32" rx="8" fill="#E7F2D8" />
      <path d="M16 26V14" stroke="#6B4A2E" strokeWidth="2" strokeLinecap="round" />
      <path d="M16 16c-8-2-11-8-10-12 6 1 10 6 10 12 0-6 4-11 10-12 1 4-2 10-10 12Z" fill="#4F8A4A" />
      <circle cx="22" cy="22" r="2.2" fill="#E8913A" />
    </>
  ),
  materials: (
    <>
      <rect width="32" height="32" rx="8" fill="#C4A574" />
      <rect x="6" y="16" width="9" height="9" rx="1.5" fill="#8B5A2B" />
      <path d="M20 9c2.4 3 2.4 6.2 0 9.2-2.2-3-2.2-6.2 0-9.2Z" fill="#7EB6D6" />
      <circle cx="24" cy="22" r="3.2" fill="#6B6B6B" />
    </>
  ),
  "day-night": (
    <>
      <rect width="32" height="32" rx="8" fill="#14353A" />
      <path d="M8 0h8v32H8A8 8 0 0 1 0 24V8A8 8 0 0 1 8 0Z" fill="#7EB6D6" />
      <circle cx="8" cy="13" r="4" fill="#E8913A" />
      <path d="M22 11a4.5 4.5 0 1 0 0 9 3.4 3.4 0 1 1 0-9Z" fill="#FFF8EE" />
    </>
  ),
  habitats: (
    <>
      <rect width="32" height="32" rx="8" fill="#D7E8C8" />
      <path d="M6 22c4-8 6-12 10-12s6 4 10 12" fill="#4F8A4A" />
      <rect x="14" y="18" width="4" height="6" rx="1" fill="#6B4A2E" />
      <ellipse cx="10" cy="24" rx="4" ry="2.2" fill="#8B6914" />
    </>
  ),
  "forces-motion": (
    <>
      <rect width="32" height="32" rx="8" fill="#1A6B8A" />
      <circle cx="12" cy="18" r="4.5" fill="#E8913A" />
      <path d="M18 18h8M22 14.5 26 18l-4 3.5" stroke="#FFF8EE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  ),
  "solar-system": (
    <>
      <rect width="32" height="32" rx="8" fill="#1B2A4A" />
      <circle cx="16" cy="16" r="4" fill="#E8913A" />
      <ellipse cx="16" cy="16" rx="10" ry="5" stroke="#F4E6C8" strokeWidth="1.2" fill="none" />
      <circle cx="25" cy="14" r="1.8" fill="#7EB6D6" />
      <circle cx="8" cy="19" r="1.4" fill="#FFF8EE" />
    </>
  ),
  "cells-micro": (
    <>
      <rect width="32" height="32" rx="8" fill="#E7F6F2" />
      <ellipse cx="15" cy="16" rx="8" ry="6" fill="#5FCFB0" />
      <circle cx="15" cy="16" r="2.4" fill="#0F6B63" />
      <circle cx="24" cy="22" r="2" fill="#E8913A" />
      <circle cx="23" cy="10" r="1.3" fill="#1A6B8A" />
    </>
  ),
  "energy-electricity": (
    <>
      <rect width="32" height="32" rx="8" fill="#F4E6C8" />
      <circle cx="16" cy="14" r="6" fill="#FFF8EE" stroke="#E8913A" strokeWidth="1.6" />
      <path d="M16 11v4l-2 2h4" stroke="#E8913A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="13.5" y="20" width="5" height="4" rx="1" fill="#1A6B8A" />
    </>
  ),
  "chemical-reactions": (
    <>
      <rect width="32" height="32" rx="8" fill="#6B4C9A" />
      <path d="M12 8h8M13 8v6l-4 10h14l-4-10V8" stroke="#FFF8EE" strokeWidth="1.7" strokeLinejoin="round" fill="none" />
      <path d="M11 20h10" stroke="#E8913A" strokeWidth="2" strokeLinecap="round" />
      <circle cx="14" cy="12" r="1" fill="#5FCFB0" />
      <circle cx="18" cy="11" r="1.1" fill="#F4E6C8" />
    </>
  ),
  "genetics-intro": (
    <>
      <rect width="32" height="32" rx="8" fill="#F8E8F0" />
      <circle cx="9" cy="14" r="3.2" fill="#E8913A" />
      <circle cx="23" cy="14" r="3.2" fill="#6B4C9A" />
      <circle cx="16" cy="22" r="3.6" fill="#B85C38" />
      <path d="M11 16.5 14 20M21 16.5 18 20" stroke="#14353A" strokeWidth="1.2" strokeLinecap="round" />
    </>
  ),
};

export function SkillMark({ id, size = 40 }: { id: SkillId; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden>
      {MARKS[id]}
    </svg>
  );
}
