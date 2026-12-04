"use client";

import type { ReactNode } from "react";
import type { ChoiceIconId } from "@/lib/choice-art";

/** Hand-drawn style SVGs for School answer tiles (not system emoji). */
export function ChoiceIcon({
  name,
  caption,
  className = "",
}: {
  name: ChoiceIconId;
  /** Short text drawn on the tile (numbers, fractions, cm…). */
  caption?: string;
  className?: string;
}) {
  if (caption) {
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden>
        <rect width="64" height="64" rx="14" fill="currentColor" opacity="0.12" />
        <text
          x="32"
          y="38"
          textAnchor="middle"
          fontSize={caption.length > 4 ? 14 : caption.length > 2 ? 18 : 22}
          fontWeight="700"
          fill="currentColor"
          fontFamily="var(--font-display), Georgia, serif"
        >
          {caption}
        </text>
      </svg>
    );
  }

  const body = name === "text" ? null : ICON[name];
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      {body}
    </svg>
  );
}

const ICON: Record<Exclude<ChoiceIconId, "text">, ReactNode> = {
  camel: (
    <>
      <ellipse cx="34" cy="40" rx="16" ry="10" fill="#C4A574" />
      <path d="M20 38c-4 2-8 8-6 12h10" fill="#C4A574" />
      <path d="M48 36c6-2 10-10 8-16-4 2-8 6-10 12" fill="#C4A574" />
      <circle cx="54" cy="18" r="5" fill="#C4A574" />
      <circle cx="56" cy="17" r="1.2" fill="#2A2018" />
      <path d="M26 48v10M34 50v10M40 48v10" stroke="#8B6914" strokeWidth="3" strokeLinecap="round" />
      <path d="M28 32c4-6 10-6 14 0" fill="#A89060" />
    </>
  ),
  palm: (
    <>
      <path d="M32 56V28" stroke="#6B4A2E" strokeWidth="5" strokeLinecap="round" />
      <path d="M32 30c-14-4-22-16-20-24 12 4 20 14 22 24 2-10 10-20 22-24 2 8-6 20-20 24" fill="#3D8B4A" />
      <ellipse cx="32" cy="56" rx="14" ry="4" fill="#8B6914" opacity=".35" />
    </>
  ),
  stone: (
    <>
      <path d="M14 40c4-14 16-22 30-18 10 3 16 14 12 24-6 12-28 14-36 4-4-5-8-6-6-10Z" fill="#8A8F96" />
      <path d="M22 36c6-2 14 0 18 6" stroke="#B0B5BA" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  clock: (
    <>
      <circle cx="32" cy="32" r="20" fill="#F4E6C8" stroke="#1A6B8A" strokeWidth="3" />
      <circle cx="32" cy="32" r="2.5" fill="#1A6B8A" />
      <path d="M32 18v14l10 6" stroke="#B85C38" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  ruler: (
    <>
      <rect x="12" y="26" width="40" height="12" rx="2" fill="#E8D4A8" stroke="#6B4A2E" strokeWidth="2" />
      <path d="M18 26v6M24 26v4M30 26v6M36 26v4M42 26v6M48 26v4" stroke="#6B4A2E" strokeWidth="1.5" />
    </>
  ),
  thermometer: (
    <>
      <rect x="28" y="10" width="8" height="32" rx="4" fill="#E8EEED" stroke="#1A6B8A" strokeWidth="2" />
      <circle cx="32" cy="48" r="10" fill="#E8913A" />
      <path d="M32 20v22" stroke="#E8913A" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  square: <rect x="14" y="14" width="36" height="36" rx="4" fill="#5FCFB0" stroke="#0F6B63" strokeWidth="3" />,
  triangle: <path d="M32 12 52 50H12Z" fill="#E8913A" stroke="#B85C38" strokeWidth="3" strokeLinejoin="round" />,
  circle: <circle cx="32" cy="32" r="18" fill="#7EB6FF" stroke="#1A6B8A" strokeWidth="3" />,
  rectangle: <rect x="10" y="20" width="44" height="24" rx="4" fill="#F0C36A" stroke="#B85C38" strokeWidth="3" />,
  half: (
    <>
      <circle cx="32" cy="32" r="18" fill="#E8EEED" stroke="#1A6B8A" strokeWidth="2" />
      <path d="M32 14a18 18 0 0 1 0 36Z" fill="#1A6B8A" />
    </>
  ),
  quarter: (
    <>
      <circle cx="32" cy="32" r="18" fill="#E8EEED" stroke="#1A6B8A" strokeWidth="2" />
      <path d="M32 32V14a18 18 0 0 1 18 18Z" fill="#1A6B8A" />
    </>
  ),
  whole: <circle cx="32" cy="32" r="18" fill="#1A6B8A" />,
  sun: (
    <>
      <circle cx="32" cy="32" r="12" fill="#F0C36A" />
      <path
        d="M32 8v6M32 50v6M8 32h6M50 32h6M14 14l4 4M46 46l4 4M14 50l4-4M46 18l4-4"
        stroke="#E8913A"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </>
  ),
  moon: (
    <>
      <circle cx="32" cy="32" r="16" fill="#D7E4EA" />
      <circle cx="38" cy="28" r="14" fill="#1A2A3A" />
    </>
  ),
  star: <path d="M32 10l5 14h15l-12 9 5 15-13-9-13 9 5-15-12-9h15Z" fill="#F0C36A" stroke="#E8913A" strokeWidth="2" />,
  water: (
    <>
      <path d="M32 12c10 14 18 24 18 34a18 18 0 1 1-36 0c0-10 8-20 18-34Z" fill="#3A9BC5" />
      <path d="M24 42c4 4 12 4 16 0" stroke="#D7F0E8" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  fish: (
    <>
      <ellipse cx="34" cy="32" rx="16" ry="10" fill="#1A6B8A" />
      <path d="M18 32 8 22v20Z" fill="#0F5A72" />
      <circle cx="42" cy="30" r="2" fill="#FFF8EE" />
    </>
  ),
  bird: (
    <>
      <ellipse cx="34" cy="34" rx="14" ry="10" fill="#5FCFB0" />
      <circle cx="44" cy="26" r="7" fill="#5FCFB0" />
      <circle cx="46" cy="25" r="1.5" fill="#14353A" />
      <path d="M50 26h8l-6 3Z" fill="#E8913A" />
      <path d="M20 34c-6-8-4-14 2-12" fill="#3DB8A8" />
    </>
  ),
  dog: (
    <>
      <ellipse cx="34" cy="38" rx="14" ry="11" fill="#C4A574" />
      <circle cx="40" cy="26" r="9" fill="#C4A574" />
      <path d="M32 20l-6-8 2 10M48 20l6-8-2 10" fill="#A89060" />
      <circle cx="38" cy="25" r="1.4" fill="#2A2018" />
      <circle cx="44" cy="25" r="1.4" fill="#2A2018" />
      <ellipse cx="42" cy="29" rx="3" ry="2" fill="#E8A07A" />
    </>
  ),
  cat: (
    <>
      <ellipse cx="32" cy="40" rx="14" ry="10" fill="#E8B86A" />
      <circle cx="32" cy="28" r="10" fill="#E8B86A" />
      <path d="M22 20 18 10l8 8M42 20l4-10-8 8" fill="#E8B86A" />
      <circle cx="28" cy="27" r="1.4" fill="#2A2018" />
      <circle cx="36" cy="27" r="1.4" fill="#2A2018" />
      <path d="M30 32h4" stroke="#2A2018" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  leaf: (
    <>
      <path d="M18 46c2-22 18-34 34-34-2 22-18 34-34 34Z" fill="#4F8A4A" />
      <path d="M22 42c10-8 20-18 28-28" stroke="#D7F0E8" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  plant: (
    <>
      <path d="M32 56V30" stroke="#6B4A2E" strokeWidth="4" strokeLinecap="round" />
      <path d="M32 36c-10-2-16-12-14-20 8 2 14 10 16 18 2-8 8-16 16-18 2 8-4 18-14 20" fill="#5F8F4A" />
      <ellipse cx="32" cy="56" rx="12" ry="3" fill="#8B6914" opacity=".35" />
    </>
  ),
  flower: (
    <>
      <circle cx="32" cy="28" r="6" fill="#F0C36A" />
      <circle cx="22" cy="24" r="7" fill="#E8913A" opacity=".9" />
      <circle cx="42" cy="24" r="7" fill="#E8913A" opacity=".9" />
      <circle cx="24" cy="36" r="7" fill="#E8913A" opacity=".9" />
      <circle cx="40" cy="36" r="7" fill="#E8913A" opacity=".9" />
      <path d="M32 34v22" stroke="#4F8A4A" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  cake: (
    <>
      <rect x="14" y="30" width="36" height="20" rx="3" fill="#F3E4DC" stroke="#B85C38" strokeWidth="2" />
      <path d="M14 38h36" stroke="#E8913A" strokeWidth="3" />
      <path d="M24 30v-8M32 30v-10M40 30v-8" stroke="#F0C36A" strokeWidth="3" strokeLinecap="round" />
      <circle cx="24" cy="20" r="2" fill="#E8913A" />
      <circle cx="32" cy="18" r="2" fill="#E8913A" />
      <circle cx="40" cy="20" r="2" fill="#E8913A" />
    </>
  ),
  apple: (
    <>
      <path d="M32 20c-12 2-18 14-16 26 2 12 14 16 16 16s14-4 16-16c2-12-4-24-16-26Z" fill="#D94A3D" />
      <path d="M32 20c2-6 8-8 10-6" stroke="#4F8A4A" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  book: (
    <>
      <path d="M12 16h18c4 0 6 2 6 6v30c0-4-2-6-6-6H12V16Z" fill="#1A6B8A" />
      <path d="M52 16H34c-4 0-6 2-6 6v30c0-4 2-6 6-6h18V16Z" fill="#0F6B63" />
      <path d="M30 22v24" stroke="#F4E6C8" strokeWidth="2" />
    </>
  ),
  car: (
    <>
      <path d="M10 36h44l-4-12H18L10 36Z" fill="#1A6B8A" />
      <rect x="8" y="36" width="48" height="10" rx="3" fill="#14353A" />
      <circle cx="20" cy="48" r="5" fill="#5A6B6E" />
      <circle cx="44" cy="48" r="5" fill="#5A6B6E" />
      <rect x="22" y="26" width="12" height="8" rx="2" fill="#7EB6FF" />
    </>
  ),
  bike: (
    <>
      <circle cx="18" cy="40" r="10" fill="none" stroke="#1A6B8A" strokeWidth="3" />
      <circle cx="46" cy="40" r="10" fill="none" stroke="#1A6B8A" strokeWidth="3" />
      <path d="M18 40 30 24h10l6 16M30 24l8 16" stroke="#B85C38" strokeWidth="3" strokeLinejoin="round" fill="none" />
    </>
  ),
  house: (
    <>
      <path d="M10 30 32 12l22 18v24H10V30Z" fill="#E8913A" />
      <rect x="26" y="36" width="12" height="18" fill="#FFF8EE" />
      <rect x="16" y="34" width="8" height="8" fill="#7EB6FF" />
      <rect x="40" y="34" width="8" height="8" fill="#7EB6FF" />
    </>
  ),
  hand: (
    <>
      <path d="M28 54V28c0-4 4-6 6-2v-6c0-4 4-4 4 0v8c2-6 6-4 6 0v6c2-4 6-2 6 2v18c0 8-6 12-14 12h-2c-6 0-10-4-10-10Z" fill="#E8A07A" />
    </>
  ),
  foot: (
    <>
      <ellipse cx="30" cy="36" rx="12" ry="18" fill="#E8A07A" />
      <ellipse cx="44" cy="44" rx="10" ry="8" fill="#E8A07A" />
    </>
  ),
  eye: (
    <>
      <ellipse cx="32" cy="32" rx="22" ry="14" fill="#FFF8EE" stroke="#1A6B8A" strokeWidth="2" />
      <circle cx="32" cy="32" r="8" fill="#1A6B8A" />
      <circle cx="34" cy="30" r="2.5" fill="#FFF8EE" />
    </>
  ),
  ear: (
    <>
      <path d="M28 12c12 0 20 10 20 22s-6 22-16 22c2-6 4-12 4-20S34 18 28 12Z" fill="#E8A07A" />
      <path d="M30 22c6 2 10 8 10 14" stroke="#C47A5A" strokeWidth="2" fill="none" />
    </>
  ),
  bee: (
    <>
      <ellipse cx="32" cy="34" rx="14" ry="10" fill="#F0C36A" />
      <path d="M20 34h24M24 28h16M24 40h16" stroke="#14353A" strokeWidth="2" />
      <path d="M22 24c-6-8 2-12 8-6M42 24c6-8-2-12-8-6" fill="#D7F0E8" opacity=".8" />
      <circle cx="40" cy="30" r="1.5" fill="#14353A" />
    </>
  ),
  birdRaptor: (
    <>
      <ellipse cx="30" cy="34" rx="16" ry="11" fill="#5A6B6E" />
      <path d="M44 30 56 24 48 34Z" fill="#E8913A" />
      <circle cx="38" cy="30" r="2" fill="#FFF8EE" />
      <path d="M14 36c-6 4-8 12-4 14" stroke="#3A4A4E" strokeWidth="3" />
    </>
  ),
  gazelle: (
    <>
      <ellipse cx="34" cy="40" rx="14" ry="9" fill="#D2B48C" />
      <path d="M46 36c6-4 8-12 4-16-2 4-4 8-6 12" fill="#D2B48C" />
      <path d="M48 18c-2-6 2-8 4-4M52 16c0-6 4-6 4-2" stroke="#8B6914" strokeWidth="2" />
      <circle cx="54" cy="28" r="1.2" fill="#2A2018" />
      <path d="M26 48v10M34 50v8M40 48v10" stroke="#8B6914" strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
  lizard: (
    <>
      <ellipse cx="32" cy="34" rx="18" ry="8" fill="#5F8F4A" />
      <circle cx="48" cy="32" r="6" fill="#5F8F4A" />
      <circle cx="50" cy="31" r="1.2" fill="#14353A" />
      <path d="M14 34c-6 2-8 8-4 10M28 42l-4 10M36 42l4 10" stroke="#3D6B30" strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
  penguin: (
    <>
      <ellipse cx="32" cy="36" rx="14" ry="18" fill="#14353A" />
      <ellipse cx="32" cy="40" rx="9" ry="12" fill="#FFF8EE" />
      <circle cx="32" cy="18" r="8" fill="#14353A" />
      <path d="M32 18h8l-4 3Z" fill="#E8913A" />
      <circle cx="29" cy="17" r="1.5" fill="#FFF8EE" />
      <circle cx="35" cy="17" r="1.5" fill="#FFF8EE" />
    </>
  ),
  bear: (
    <>
      <ellipse cx="32" cy="36" rx="16" ry="14" fill="#E8EEED" />
      <circle cx="32" cy="22" r="10" fill="#E8EEED" />
      <circle cx="22" cy="16" r="5" fill="#E8EEED" />
      <circle cx="42" cy="16" r="5" fill="#E8EEED" />
      <circle cx="28" cy="22" r="1.5" fill="#14353A" />
      <circle cx="36" cy="22" r="1.5" fill="#14353A" />
      <ellipse cx="32" cy="27" rx="3" ry="2" fill="#5A6B6E" />
    </>
  ),
  microbe: (
    <>
      <circle cx="32" cy="32" r="14" fill="#5FCFB0" />
      <circle cx="26" cy="28" r="3" fill="#0F6B63" />
      <circle cx="36" cy="34" r="4" fill="#0F6B63" />
      <path d="M18 20l4 4M46 20l-4 4M18 44l4-4M46 44l-4-4" stroke="#3DB8A8" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  spoon: (
    <>
      <ellipse cx="24" cy="22" rx="10" ry="12" fill="#B0B5BA" />
      <rect x="20" y="30" width="8" height="26" rx="3" fill="#8A8F96" />
    </>
  ),
  nail: (
    <>
      <rect x="28" y="12" width="8" height="36" rx="2" fill="#8A8F96" />
      <path d="M20 12h24l-4 8H24Z" fill="#5A6B6E" />
    </>
  ),
  glass: (
    <>
      <path d="M20 14h24l-4 36H24L20 14Z" fill="#7EB6FF" opacity=".7" stroke="#1A6B8A" strokeWidth="2" />
      <rect x="22" y="50" width="20" height="4" rx="1" fill="#1A6B8A" />
    </>
  ),
  metal: (
    <>
      <rect x="12" y="22" width="40" height="20" rx="3" fill="#8A8F96" />
      <path d="M16 28h32M16 36h32" stroke="#D7E4EA" strokeWidth="2" />
    </>
  ),
  grass: (
    <>
      <path d="M16 50c4-16 2-28 0-34M28 50c2-20 8-30 6-36M40 50c0-18 6-28 10-34M52 50c-2-14 0-24 2-30" stroke="#4F8A4A" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  flour: (
    <>
      <path d="M20 48c0-16 8-28 12-28s12 12 12 28" fill="#FFF8EE" stroke="#C4A574" strokeWidth="2" />
      <ellipse cx="32" cy="48" rx="16" ry="6" fill="#F4E6C8" />
    </>
  ),
  dna: (
    <>
      <path d="M24 12c16 8 16 16 0 24 16 8 16 16 0 24" stroke="#1A6B8A" strokeWidth="3" fill="none" />
      <path d="M40 12c-16 8-16 16 0 24-16 8-16 16 0 24" stroke="#E8913A" strokeWidth="3" fill="none" />
      <path d="M26 20h12M26 36h12M26 52h12" stroke="#5FCFB0" strokeWidth="2" />
    </>
  ),
  magnet: (
    <>
      <path d="M18 20h12v24c0 8 6 12 12 12s12-4 12-12V20h12v24c0 16-12 24-24 24S18 60 18 44V20Z" fill="#E8913A" />
      <rect x="18" y="20" width="12" height="10" fill="#1A6B8A" />
      <rect x="42" y="20" width="12" height="10" fill="#1A6B8A" />
    </>
  ),
  battery: (
    <>
      <rect x="16" y="20" width="32" height="28" rx="4" fill="#5FCFB0" stroke="#0F6B63" strokeWidth="2" />
      <rect x="26" y="14" width="12" height="6" rx="1" fill="#0F6B63" />
      <path d="M24 34h16" stroke="#FFF8EE" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  planet: (
    <>
      <circle cx="32" cy="32" r="14" fill="#E8913A" />
      <ellipse cx="32" cy="32" rx="24" ry="8" stroke="#F0C36A" strokeWidth="3" fill="none" transform="rotate(-20 32 32)" />
    </>
  ),
  gravity: (
    <>
      <circle cx="32" cy="18" r="8" fill="#1A6B8A" />
      <path d="M32 28v22" stroke="#B85C38" strokeWidth="3" strokeLinecap="round" strokeDasharray="4 3" />
      <path d="M32 52l-6-8h12Z" fill="#E8913A" />
    </>
  ),
  friction: (
    <>
      <rect x="10" y="36" width="44" height="10" rx="2" fill="#8B6914" />
      <rect x="22" y="24" width="20" height="12" rx="2" fill="#1A6B8A" />
      <path d="M18 40h6M28 42h6M38 40h6" stroke="#F4E6C8" strokeWidth="2" />
    </>
  ),
  loop: (
    <>
      <circle cx="32" cy="32" r="16" fill="none" stroke="#1A6B8A" strokeWidth="4" />
      <path d="M44 20l6 2-2 6" stroke="#E8913A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  ),
  east: (
    <>
      <circle cx="32" cy="32" r="20" fill="#D8E8F2" stroke="#1A6B8A" strokeWidth="2" />
      <path d="M20 32h20l-6-6M40 32l-6 6" stroke="#E8913A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  ),
  west: (
    <>
      <circle cx="32" cy="32" r="20" fill="#D8E8F2" stroke="#1A6B8A" strokeWidth="2" />
      <path d="M44 32H24l6-6M24 32l6 6" stroke="#E8913A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  ),
  north: (
    <>
      <circle cx="32" cy="32" r="20" fill="#D8E8F2" stroke="#1A6B8A" strokeWidth="2" />
      <path d="M32 44V24l-6 6M32 24l6 6" stroke="#E8913A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  ),
  scale: (
    <>
      <path d="M32 14v36" stroke="#5A6B6E" strokeWidth="3" strokeLinecap="round" />
      <path d="M16 28h32" stroke="#5A6B6E" strokeWidth="3" />
      <path d="M16 28l-6 14h12Z" fill="#1A6B8A" />
      <path d="M48 28l-6 14h12Z" fill="#E8913A" />
    </>
  ),
  idk: (
    <>
      <circle cx="32" cy="32" r="20" fill="#E8EEED" stroke="#5A6B6E" strokeWidth="2" />
      <path d="M26 26c0-4 3-7 7-7s6 2 6 6c0 3-2 4-4 6" stroke="#5A6B6E" strokeWidth="3" strokeLinecap="round" fill="none" />
      <circle cx="32" cy="42" r="2.5" fill="#5A6B6E" />
    </>
  ),
  tileA: <circle cx="32" cy="32" r="18" fill="#1A6B8A" />,
  tileB: <rect x="14" y="14" width="36" height="36" rx="8" fill="#0f6b63" />,
  tileC: <path d="M32 12 52 50H12Z" fill="#b85c38" />,
  tileD: <path d="M32 10 54 32 32 54 10 32Z" fill="#e8913a" />,
  tileE: <path d="M32 12l6 12 14 2-10 10 2 14-12-6-12 6 2-14-10-10 14-2Z" fill="#5A6B6E" />,
};
