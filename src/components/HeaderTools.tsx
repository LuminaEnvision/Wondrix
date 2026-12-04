"use client";

import { LanguageIcon } from "@/components/LanguageIcon";
import { ThemeIcon } from "@/components/ThemeIcon";

/** Language + theme controls for the shell corner. */
export function HeaderTools({
  className = "",
  showLanguage = true,
}: {
  className?: string;
  /** Public marketing pages stay English, so they hide the language toggle. */
  showLanguage?: boolean;
}) {
  return (
    <div className={`flex items-center gap-2 ${className}`.trim()}>
      <ThemeIcon />
      {showLanguage ? <LanguageIcon /> : null}
    </div>
  );
}
