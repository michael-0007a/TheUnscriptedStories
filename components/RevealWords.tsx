"use client";
import { Fragment, useEffect, useRef } from "react";

/** Words rise into place as the block scrolls into view. Visible without JS. */
export function RevealWords({
  as: Tag = "p",
  text,
  className = "",
}: {
  as?: "p" | "h1" | "h2";
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    // Text already on screen stays put: hiding it after first paint delays LCP (same rule as Motion).
    if (
      !el ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      el.getBoundingClientRect().top < window.innerHeight
    )
      return;
    el.classList.add("rw-armed");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.classList.add("rw-in");
        io.disconnect();
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref as never} className={`reveal-words ${className}`}>
      {text.split(/\s+/).map((word, i) => (
        <Fragment key={i}>
          <span className="rw">
            <span style={{ "--w": i } as React.CSSProperties}>{word}</span>
          </span>{" "}
        </Fragment>
      ))}
    </Tag>
  );
}
