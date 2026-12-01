"use client";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "./BrandLogo";
import { Icon } from "@/components/Icon";

type Phase = "pending" | "gathering" | "revealing" | "ready";

const DRAW = 1900; // logo signature + counter (ink timings scaled 0.6 in motion.css)
const DROP_GAP = 140; // between photos landing in the pile
const DROP = 650;
const SPREAD = 900; // pile expanding into the full grid
const EASE_IN_OUT = "cubic-bezier(0.76, 0, 0.24, 1)";
const EASE_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";
// Fixed offsets (fractions of the viewport) and sizes so the pile looks
// hand-tossed, like loose prints, rather than a shrunken grid.
const SCATTER = [
  { x: -0.1, y: 0.05, s: 0.5 },
  { x: 0.06, y: -0.09, s: 0.44 },
  { x: 0.13, y: 0.06, s: 0.52 },
  { x: -0.07, y: -0.06, s: 0.46 },
  { x: -0.12, y: 0.1, s: 0.42 },
  { x: 0.1, y: 0.02, s: 0.5 },
];

/** Where a tile sits in the pile: pulled toward screen centre, shrunk, offset. */
function pileTransform(tile: HTMLElement, i: number) {
  const r = tile.getBoundingClientRect();
  const w = window.innerWidth;
  const h = window.innerHeight;
  const { x, y, s } = SCATTER[i % SCATTER.length];
  const tx = w / 2 + (r.left + r.width / 2 - w / 2) * 0.35 + x * w;
  const ty = h / 2 + (r.top + r.height / 2 - h / 2) * 0.3 + y * h;
  const dx = (tx - (r.left + r.width / 2)).toFixed(1);
  const dy = (ty - (r.top + r.height / 2)).toFixed(1);
  const scale = w < 700 ? s * 1.3 : s; // phones: bigger prints, fewer pixels
  return `translate(${dx}px, ${dy}px) scale(${scale})`;
}

export function BrandIntro({ children }: { children: React.ReactNode }) {
  const [phase, setPhase] = useState<Phase>("pending");
  const [entry, setEntry] = useState<"grid" | "curtain">("curtain");
  const dialog = useRef<HTMLDialogElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const piles = useRef<string[]>([]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = false;
    try {
      seen = sessionStorage.getItem("intro-seen") === "1";
    } catch {} // storage blocked: just play the intro
    if (media.matches || seen) {
      setPhase("ready");
      return;
    }
    dialog.current?.showModal();
    const tiles = Array.from(
      document.querySelectorAll<HTMLElement>(".mosaic-tile"),
    );
    const grid = tiles.length > 0 && window.scrollY < 40;
    setEntry(grid ? "grid" : "curtain");

    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / DRAW);
      if (count.current) count.current.textContent = `${Math.round(p * 100)}%`;
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    const advance = (next: Phase) =>
      setPhase((current) => (current === "ready" ? "ready" : next));
    const timers = grid
      ? [
          window.setTimeout(() => advance("gathering"), DRAW),
          window.setTimeout(
            () => advance("revealing"),
            DRAW + tiles.length * DROP_GAP + DROP,
          ),
          window.setTimeout(
            () => setPhase("ready"),
            DRAW + tiles.length * DROP_GAP + DROP + SPREAD,
          ),
        ]
      : [
          window.setTimeout(() => advance("revealing"), DRAW + 200),
          window.setTimeout(() => setPhase("ready"), DRAW + 1100),
        ];
    const reduce = () => {
      if (media.matches) setPhase("ready");
    };
    media.addEventListener("change", reduce);
    return () => {
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
      media.removeEventListener("change", reduce);
    };
  }, []);

  // The photo pile: drop each tile in, then spread them all into the grid.
  useEffect(() => {
    if (entry !== "grid") return;
    const tiles = Array.from(
      document.querySelectorAll<HTMLElement>(".mosaic-tile"),
    );
    if (phase === "gathering") {
      piles.current = tiles.map(pileTransform);
      tiles.forEach((tile, i) =>
        tile.animate(
          [
            {
              transform: `${piles.current[i]} translateY(90px)`,
              opacity: 0,
            },
            { transform: piles.current[i], opacity: 1 },
          ],
          {
            duration: DROP,
            delay: i * DROP_GAP,
            easing: EASE_OUT,
            fill: "both",
          },
        ),
      );
    }
    if (phase === "revealing") {
      tiles.forEach((tile, i) => {
        tile.getAnimations().forEach((a) => a.cancel());
        tile.animate([{ transform: piles.current[i] }, { transform: "none" }], {
          duration: SPREAD,
          easing: EASE_IN_OUT,
          fill: "both",
        });
      });
    }
    if (phase === "ready")
      tiles.forEach((tile) => tile.getAnimations().forEach((a) => a.cancel()));
  }, [phase, entry]);

  useEffect(() => {
    if (phase !== "ready") return;
    dialog.current?.close();
    try {
      sessionStorage.setItem("intro-seen", "1");
    } catch {}
  }, [phase]);

  return (
    <div className="brand-experience" data-intro={phase} data-entry={entry}>
      <dialog
        ref={dialog}
        className="brand-splash"
        aria-label="Welcome to The Unscripted Stories"
        onCancel={() => setPhase("ready")}
      >
        <div className="splash-mark">
          <BrandLogo />
        </div>
        <span ref={count} className="splash-count" aria-hidden="true">
          0%
        </span>
        <button
          className="splash-skip"
          autoFocus
          onClick={() => setPhase("ready")}
        >
          Skip intro{" "}
          <span aria-hidden="true">
            <Icon name="arrow-up-right" />
          </span>
        </button>
      </dialog>
      {children}
      <noscript>
        <style>{`.brand-splash{display:none!important}`}</style>
      </noscript>
    </div>
  );
}
