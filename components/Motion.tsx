"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

let lenis: Lenis | null = null;

/** Floating wheel scroll (Lenis). Off under reduced motion; touch keeps native scrolling. */
export function Motion() {
  const pathname = usePathname();

  // The page-change curtain pins the old page where it was seen (globals.css, --vt-y).
  useEffect(() => {
    const pin = () =>
      document.documentElement.style.setProperty("--vt-y", `${window.scrollY}px`);
    document.addEventListener("click", pin, true);
    window.addEventListener("popstate", pin, true);
    return () => {
      document.removeEventListener("click", pin, true);
      window.removeEventListener("popstate", pin, true);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    lenis = new Lenis({
      autoRaf: true,
      lerp: 0.075, // lower = more glide after the wheel stops
      wheelMultiplier: 0.9,
      anchors: { offset: -90 },
      stopInertiaOnNavigate: true,
      // Dialogs (menu, lightbox) and locked pages scroll natively.
      prevent: (node) => !!node.closest("dialog, [role='dialog']"),
      virtualScroll: () => document.body.style.overflow !== "hidden",
    });
    return () => {
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  // A new page starts at the top without the glide carrying over.
  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return null;
}
