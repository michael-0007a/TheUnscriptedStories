"use client";

import { useEffect } from "react";

// Where each print lands in the loose collage, as fractions of the viewport (centre x, centre y)
// and its width. Fixed, so the pile looks tossed by hand but the same every visit.
const PILE = [
  { x: 0.24, y: 0.5, w: 0.24 },
  { x: 0.5, y: 0.3, w: 0.26 },
  { x: 0.76, y: 0.42, w: 0.25 },
  { x: 0.36, y: 0.72, w: 0.23 },
  { x: 0.62, y: 0.7, w: 0.22 },
  { x: 0.84, y: 0.78, w: 0.2 },
];
const START = 1450; // the signature finishes drawing
const GAP = 170; // between prints rising in
const RISE = 950;
const SPREAD_AT = 3350; // the splash lifts and the pile spreads into the grid
const SPREAD = 1300;
const EASE_OUT = "cubic-bezier(0.24, 1, 0.52, 1)"; // the house ease, same as --ease-out
const EASE_IN_OUT = "cubic-bezier(0.76, 0, 0.24, 1)";

/** After the splash on the home page: prints rise into a loose pile over the logo, then spread into their hero places. */
export function HeroIntro() {
  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.splash !== "pile" || window.scrollY > 40) return;
    const tiles = Array.from(
      document.querySelectorAll<HTMLElement>(".mosaic-tile"),
    );
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    // Print size follows the shorter side, so ultra-wide screens and landscape phones keep the pile on screen.
    const unit = Math.min(vw, vh * 1.5);
    const phone = vw < 700 && vh > vw;
    // Times are from page start, so a slow hydration only shortens the wait.
    const now = performance.now();
    const at = (ms: number) => Math.max(0, ms - now);

    const animations = tiles.flatMap((tile, i) => {
      const r = tile.getBoundingClientRect();
      const p = PILE[i % PILE.length];
      const scale = ((phone ? p.w * 1.7 : p.w) * unit) / r.width;
      const spread = Math.min(vw, unit * 1.6);
      const dx = vw / 2 + (p.x - 0.5) * spread - (r.left + r.width / 2);
      const dy = p.y * vh - (r.top + r.height / 2);
      const pile = `translate(${dx}px, ${dy}px) scale(${scale})`;
      const below = `translate(${dx}px, ${dy + vh * 0.6}px) scale(${scale})`;
      return [
        tile.animate(
          [
            { transform: below, opacity: 0 },
            { transform: pile, opacity: 1 },
          ],
          {
            duration: RISE,
            delay: at(START + i * GAP),
            easing: EASE_OUT,
            fill: "both",
          },
        ),
        tile.animate(
          [
            { transform: pile, opacity: 1 },
            { transform: "none", opacity: 1 },
          ],
          {
            duration: SPREAD,
            delay: at(SPREAD_AT),
            easing: EASE_IN_OUT,
            fill: "forwards",
            composite: "replace",
          },
        ),
      ];
    });

    // Skipped (any input) or finished: the splash flag goes, and every print snaps home.
    const done = new MutationObserver(() => {
      if (root.dataset.splash === undefined) {
        animations.forEach((a) => a.cancel());
        done.disconnect();
      }
    });
    done.observe(root, { attributes: true, attributeFilter: ["data-splash"] });
    return () => {
      done.disconnect();
      animations.forEach((a) => a.cancel());
    };
  }, []);
  return null;
}
