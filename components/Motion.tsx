"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
// Blocks that rise into place as they scroll in. Hero and the sticky about
// feature have their own motion, so they are left alone.
const TEXT = [
  ".section-heading",
  ".page-intro > *",
  ".story-preview-caption",
  ".experience-preview-grid > article",
  ".home-experience-note",
  ".home-editorial-copy > *",
  ".home-question-list",
  "main section:not(.mosaic-hero):not(.about-feature) :is(h2, h3, blockquote, details)",
  ".feature-text-reveal",
  ".footer-main > *",
].join(",");
// Photos come into focus: the frame opens and the picture settles.
const PHOTOS = [".story-preview-image", ".gallery-tile", ".feature-block .overflow-hidden"].join(",");

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Smooth wheel scrolling (Lenis), a nav that steps aside on the way down, and scroll reveals. */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    if (reducedMotion()) return;
    const lenis = new Lenis({
      autoRaf: true,
      anchors: { offset: -90 },
      stopInertiaOnNavigate: true,
      // Let dialogs (menu, lightbox, intro) and locked pages scroll natively.
      prevent: (node) => !!node.closest("dialog, [role='dialog']"),
      virtualScroll: () => document.body.style.overflow !== "hidden",
    });

    const nav = document.querySelector<HTMLElement>("nav[aria-label='Primary']");
    let last = 0;
    lenis.on("scroll", ({ scroll }: Lenis) => {
      if (nav && document.body.style.overflow !== "hidden") {
        nav.toggleAttribute("data-hidden", scroll > 240 && scroll > last);
      }
      last = scroll;
    });
    return () => {
      lenis.destroy();
      nav?.removeAttribute("data-hidden");
    };
  }, []);

  useEffect(() => {
    if (reducedMotion()) return;
    const found = Array.from(
      document.querySelectorAll<HTMLElement>(`${TEXT},${PHOTOS}`),
    );
    // Only animate what's still below the fold, and never a block inside another one.
    const targets = found.filter(
      (el) =>
        el.getBoundingClientRect().top > window.innerHeight &&
        !found.some((other) => other !== el && other.contains(el)),
    );
    targets.forEach((el) => el.classList.add("rv-wait"));

    const io = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, i) => {
            const el = entry.target as HTMLElement;
            io.unobserve(el);
            el.classList.remove("rv-wait");
            const delay = Math.min(i, 6) * 90;
            if (el.matches(PHOTOS)) {
              el.animate(
                [
                  { clipPath: "inset(14% 8% 14% 8%)", opacity: 0 },
                  { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 },
                ],
                { duration: 1300, delay, easing: EASE, fill: "backwards" },
              );
              el.querySelector("img")?.animate(
                [{ transform: "scale(1.18)" }, { transform: "scale(1)" }],
                { duration: 1600, delay, easing: EASE, fill: "backwards" },
              );
            } else {
              el.animate(
                [
                  { opacity: 0, transform: "translateY(32px)" },
                  { opacity: 1, transform: "none" },
                ],
                { duration: 1000, delay, easing: EASE, fill: "backwards" },
              );
            }
          });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    targets.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      targets.forEach((el) => el.classList.remove("rv-wait"));
    };
  }, [pathname]);

  return null;
}
