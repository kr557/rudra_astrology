"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { homePath, localeFromPath } from "@/lib/i18n";
import { startPageEffects } from "@/lib/effects";

/** Runs the scroll/text/counter animations for whichever page is on screen. */
export default function PageEffects() {
  const pathname = usePathname();

  useEffect(() => {
    // Accordions and tabs work through Bootstrap's data-bs-* attributes.
    import("bootstrap/js/dist/collapse");
    import("bootstrap/js/dist/tab");
  }, []);

  useEffect(() => {
    const locale = localeFromPath(pathname);
    // Only the home pages are translated so far; the rest are in English.
    document.documentElement.lang = pathname === homePath(locale) ? locale : "en";
  }, [pathname]);

  useEffect(() => startPageEffects(), [pathname]);

  return null;
}
