"use client";

import { useEffect } from "react";
import { saveLanguage } from "@/lib/use-client-state";

/** English across every page until Arabic copy is approved. */
export function LangSync() {
  useEffect(() => {
    document.documentElement.lang = "en";
    document.documentElement.dir = "ltr";
    try {
      const stored = localStorage.getItem("wondrix-language");
      const raw = localStorage.getItem("wondrix-profile");
      const profileLang = raw ? (JSON.parse(raw) as { language?: string }).language : undefined;
      if (stored === "ar" || profileLang === "ar") saveLanguage("en");
    } catch {
      /* ignore */
    }
  }, []);
  return null;
}
