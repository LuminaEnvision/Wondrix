"use client";

import { ThemeIcon } from "@/components/ThemeIcon";

/** Theme control for the shell corner. */
export function HeaderTools({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`.trim()}>
      <ThemeIcon />
    </div>
  );
}
