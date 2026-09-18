"use client";

import { useEffect, useRef, useState } from "react";
import data from "@/content/site.json";
import { BrandLogo } from "@/components/BrandLogo";
import Link from "next/link";
import { usePathname } from "next/navigation";

const { navigation } = data;

export function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const main = document.querySelector("main");
    const footer = document.querySelector("footer.site-footer");
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");
    document.dispatchEvent(new CustomEvent("site:menu", { detail: true }));
    // Focus on the next frame, without waiting for the visual transition.
    let focusTimer = 0;
    function focusFirstLink() {
      const first = overlay.current?.querySelector("a");
      first?.focus({ preventScroll: true });
      if (first && document.activeElement !== first)
        focusTimer = window.requestAnimationFrame(focusFirstLink);
    }
    focusTimer = window.requestAnimationFrame(focusFirstLink);
    function keydown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
      if (event.key !== "Tab") return;
      const links = Array.from(overlay.current?.querySelectorAll("a") ?? []);
      const targets = [button.current, ...links].filter(
        (el): el is HTMLButtonElement | HTMLAnchorElement => !!el,
      );
      const index = targets.indexOf(
        document.activeElement as HTMLAnchorElement,
      );
      event.preventDefault();
      targets[
        (index + (event.shiftKey ? -1 : 1) + targets.length) % targets.length
      ]?.focus();
    }
    document.addEventListener("keydown", keydown);
    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = previous;
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      document.removeEventListener("keydown", keydown);
      document.dispatchEvent(new CustomEvent("site:menu", { detail: false }));
    };
  }, [open]);

  function close() {
    setOpen(false);
    button.current?.focus();
  }

  return (
    <>
      <nav
        className="fixed w-full top-0 left-0 px-5 sm:px-8 md:px-12 py-4 md:py-6 flex justify-between items-center z-50 transition-all duration-300 backdrop-blur-md bg-black/40 border-b border-white/5"
        aria-label="Primary"
      >
        <Link href="/" onClick={close} className="z-50 flex items-center gap-3">
          <BrandLogo className="nav-brand" />
        </Link>
        <div className="hidden xl:flex items-center space-x-8 text-xs uppercase tracking-[0.25em] text-white/70 font-sans font-medium">
          {navigation.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              onClick={close}
              className={`hover:text-white transition-colors duration-200${link.href === "/contact" ? " border border-white/20 px-4 py-2 rounded-full hover:border-white" : ""}`}
            >
              {link.label}
            </Link>
          ))}
        </div>
        <button
          ref={button}
          id="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="menu-overlay"
          className="z-50 text-white flex items-center gap-3 group p-2 rounded-lg hover:bg-white/5 transition-colors"
        >
          <span className="text-[11px] tracking-widest uppercase text-white/70 group-hover:text-white transition-colors font-sans hidden sm:inline">
            Menu
          </span>
          <span
            className="flex flex-col gap-1.5 justify-center items-end"
            aria-hidden="true"
          >
            <span
              className="w-6 h-[1.5px] bg-white block transition-all duration-300 group-hover:w-7"
              style={
                open
                  ? { transform: "translateY(4px) rotate(45deg)" }
                  : undefined
              }
            />
            <span
              className="w-4 h-[1.5px] bg-white block transition-all duration-300 group-hover:w-7"
              style={
                open
                  ? {
                      transform: "translateY(-4px) rotate(-45deg)",
                      width: "1.5rem",
                    }
                  : undefined
              }
            />
          </span>
        </button>
      </nav>
      <div
        ref={overlay}
        id="menu-overlay"
        className={`fixed inset-0 bg-[#111]/95 backdrop-blur-xl z-40 flex items-center justify-center${open ? " active" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!open}
        inert={!open}
      >
        <ul className="text-center space-y-4 md:space-y-6">
          {navigation.menu.map((link, index) => (
            <li key={link.href} className="overflow-hidden">
              <Link
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                onClick={close}
                style={{
                  transitionDelay: open ? `${index * 0.025}s` : "0s",
                }}
                className="menu-link block text-3xl sm:text-5xl md:text-6xl font-display uppercase tracking-widest text-white/70 hover:text-white transition-colors translate-y-full"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
