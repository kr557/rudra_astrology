"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { startPageEffects } from "@/lib/effects";

/** Runs the scroll/text/counter animations for whichever page is on screen. */
export default function PageEffects() {
  const pathname = usePathname();

  useEffect(() => {
    // Accordions and tabs work through Bootstrap's data-bs-* attributes.
    import("bootstrap/js/dist/collapse");
    import("bootstrap/js/dist/tab");
  }, []);

  useEffect(() => startPageEffects(), [pathname]);

  return null;
}
