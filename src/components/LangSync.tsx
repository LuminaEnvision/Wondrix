"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { langInfo } from "@/lib/i18n";
import { useLang } from "@/lib/use-client-state";

/** Keeps <html lang dir> in sync with the saved language (RTL for Arabic). */
export function LangSync() {
  const lang = useLang();
  const pathname = usePathname();
  // Marketing site is English-only for now, even if the app language is Arabic.
  const englishOnly = pathname === "/website";
  useEffect(() => {
    if (englishOnly) {
      document.documentElement.lang = "en";
      document.documentElement.dir = "ltr";
      return;
    }
    const info = langInfo(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = info.dir;
  }, [lang, englishOnly]);
  return null;
}
