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

  const pages = navigation.links.filter(
    (link) => link.href !== "/" && link.href !== "/contact",
  );
  const inquire = navigation.links.find((link) => link.href === "/contact")!;
  return (
    <>
      <nav className="site-nav" aria-label="Primary">
        <div className="site-nav-inner content-shell">
          <div className="nav-links nav-links-start">
            {pages.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                onClick={close}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <Link
            href="/"
            onClick={close}
            className="nav-home"
            aria-label="The Unscripted Stories, home"
          >
            <BrandLogo className="nav-brand" />
          </Link>
          <div className="nav-links nav-links-end">
            <Link
              href={inquire.href}
              aria-current={pathname === inquire.href ? "page" : undefined}
              onClick={close}
              className="nav-inquire"
            >
              {inquire.label}
            </Link>
          </div>
          <button
            ref={button}
            id="menu-toggle"
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="menu-overlay"
            className="menu-toggle"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>
      <div
        ref={overlay}
        id="menu-overlay"
        className={`menu-overlay${open ? " active" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!open}
        inert={!open}
      >
        <ul className="content-shell">
          {navigation.menu.map((link, i) => (
            <li key={link.href} style={{ "--i": i } as React.CSSProperties}>
              <Link
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                onClick={close}
                className="menu-link"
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
