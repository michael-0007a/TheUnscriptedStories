"use client";
import { useEffect, useRef } from "react";

type Drop = { x: number; y: number; life: number; seed: number };

/**
 * An ink blot that trails the pointer and reveals the photo in colour inside
 * it, over the black-and-white version (siemprericc-style). Mouse/trackpad only; touch and
 * reduced-motion users never see it.
 */
export function InkCursor() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const section = canvas?.closest("section");
    const photo = canvas?.parentElement?.querySelector("img");
    const ctx = canvas?.getContext("2d");
    if (!canvas || !section || !photo || !ctx) return;
    if (
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const trail: Drop[] = [];
    // The lead blot eases toward the pointer, so it lags and stretches like ink.
    const lead = { x: 0, y: 0, tx: 0, ty: 0, size: 0, on: false };
    let frame = 0;

    function resize() {
      const r = canvas!.getBoundingClientRect();
      canvas!.width = r.width * dpr;
      canvas!.height = r.height * dpr;
    }

    function blot(
      x: number,
      y: number,
      radius: number,
      seed: number,
      t: number,
    ) {
      const r = radius * dpr;
      ctx!.beginPath();
      for (let i = 0; i <= 64; i++) {
        const a = (i / 64) * Math.PI * 2;
        const wobble =
          1 +
          0.12 * Math.sin(a * 3 + seed + t * 0.0012) +
          0.07 * Math.sin(a * 5 - seed * 2 + t * 0.0019) +
          0.04 * Math.sin(a * 9 + seed * 3 - t * 0.001) +
          0.018 * Math.sin(a * 23 + seed * 5);
        const px = x * dpr + Math.cos(a) * r * wobble;
        const py = y * dpr + Math.sin(a) * r * wobble;
        if (i === 0) ctx!.moveTo(px, py);
        else ctx!.lineTo(px, py);
      }
      ctx!.fill();
    }

    // Same crop as the CSS: object-fit: cover; object-position: 70% center.
    function drawPhoto() {
      const cw = canvas!.width;
      const ch = canvas!.height;
      const iw = photo!.naturalWidth;
      const ih = photo!.naturalHeight;
      if (!iw || !ih) return;
      const s = Math.max(cw / iw, ch / ih);
      const dw = iw * s;
      const dh = ih * s;
      ctx!.drawImage(photo!, (cw - dw) * 0.7, (ch - dh) * 0.5, dw, dh);
    }

    function draw(t: number) {
      const { width, height } = canvas!;
      ctx!.globalCompositeOperation = "source-over";
      ctx!.clearRect(0, 0, width, height);

      lead.x += (lead.tx - lead.x) * 0.14;
      lead.y += (lead.ty - lead.y) * 0.14;
      lead.size += ((lead.on ? 1 : 0) - lead.size) * 0.1;

      // 1. The blot shapes, with a soft feathered edge.
      ctx!.fillStyle = "#fff";
      ctx!.shadowColor = "#fff";
      ctx!.shadowBlur = 22 * dpr;
      if (lead.size > 0.01) blot(lead.x, lead.y, 120 * lead.size, 1.7, t);
      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].life -= 0.035;
        if (trail[i].life <= 0) trail.splice(i, 1);
        else blot(trail[i].x, trail[i].y, 78 * trail[i].life, trail[i].seed, t);
      }
      ctx!.shadowBlur = 0;

      // 2. The photo, only inside the blots.
      ctx!.globalCompositeOperation = "source-in";
      drawPhoto();

      // 3. Darken it the way the CSS gradient darkens the photo, but only
      // half as much, so colour shows through yet the text stays readable.
      ctx!.globalCompositeOperation = "source-atop";
      const shade = ctx!.createLinearGradient(0, 0, width, 0);
      const mobile = window.innerWidth <= 900;
      shade.addColorStop(0, mobile ? "rgba(5,5,5,0.55)" : "rgba(5,5,5,0.6)");
      shade.addColorStop(0.38, mobile ? "rgba(5,5,5,0.55)" : "rgba(5,5,5,0.5)");
      shade.addColorStop(0.6, mobile ? "rgba(5,5,5,0.55)" : "rgba(5,5,5,0.3)");
      shade.addColorStop(1, mobile ? "rgba(5,5,5,0.55)" : "rgba(5,5,5,0.1)");
      ctx!.fillStyle = shade;
      ctx!.fillRect(0, 0, width, height);

      const moving =
        Math.abs(lead.tx - lead.x) > 0.5 || Math.abs(lead.ty - lead.y) > 0.5;
      const visible = lead.on || lead.size > 0.01 || trail.length > 0;
      frame = visible || moving ? requestAnimationFrame(draw) : 0;
    }

    function wake() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    let last = { x: -999, y: -999 };
    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      const r = canvas!.getBoundingClientRect();
      const x = event.clientX - r.left;
      const y = event.clientY - r.top;
      if (!lead.on) {
        lead.x = x;
        lead.y = y;
      }
      lead.tx = x;
      lead.ty = y;
      lead.on = true;
      if (Math.hypot(x - last.x, y - last.y) > 26) {
        last = { x, y };
        trail.push({ x, y, life: 1, seed: Math.random() * 10 });
        if (trail.length > 24) trail.shift();
      }
      wake();
    }
    function leave() {
      lead.on = false;
      wake();
    }

    resize();
    window.addEventListener("resize", resize);
    section.addEventListener("pointermove", move);
    section.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerleave", leave);
    };
  }, []);
  return <canvas ref={ref} className="ink-cursor" aria-hidden="true" />;
}
