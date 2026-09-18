"use client";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "./BrandLogo";
export function BrandIntro({ children }: { children: React.ReactNode }) {
  const [phase, setPhase] = useState("pending");
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      setPhase("ready");
      return;
    }
    dialog.current?.showModal();
    const reveal = window.setTimeout(
      () =>
        setPhase((current) => (current === "ready" ? "ready" : "revealing")),
      3500,
    );
    const finish = window.setTimeout(() => setPhase("ready"), 4000);
    const reduce = () => {
      if (media.matches) setPhase("ready");
    };
    media.addEventListener("change", reduce);
    return () => {
      clearTimeout(reveal);
      clearTimeout(finish);
      media.removeEventListener("change", reduce);
    };
  }, []);
  useEffect(() => {
    if (phase !== "ready") return;
    dialog.current?.close();
  }, [phase]);
  return (
    <div className="brand-experience" data-intro={phase}>
      <dialog
        ref={dialog}
        className="brand-splash"
        aria-label="Welcome to The Unscripted Stories"
        onCancel={() => setPhase("ready")}
      >
        <div className="splash-mark">
          <BrandLogo />
        </div>
        <button
          className="splash-skip"
          autoFocus
          onClick={() => setPhase("ready")}
        >
          Skip intro <span aria-hidden="true">↗</span>
        </button>
      </dialog>
      {children}
      <noscript>
        <style>{`.brand-splash{display:none!important}.growing-vine *{animation:none!important;opacity:1!important;stroke-dashoffset:0!important}`}</style>
      </noscript>
    </div>
  );
}
