"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#credentials", label: "Résumé" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${scrolled || open ? "bg-bg/90 backdrop-blur border-b border-line" : "border-b border-transparent"}`}>
      <nav className="mx-auto flex h-[72px] max-w-wrap items-center justify-between px-6" aria-label="Main">
        <a href="#top" className="font-semibold tracking-[-0.01em]">Tayyab Janjua</a>
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}><a href={l.href} className="link text-muted hover:text-text">{l.label}</a></li>
          ))}
        </ul>
        <a href="#contact" className="btn btn-ghost hidden !min-h-[44px] md:inline-flex">Get in touch</a>
        <button
          type="button"
          className="-mr-2 flex h-11 w-11 items-center justify-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3 w-5">
            <span className={`absolute left-0 h-[1.5px] w-5 bg-text transition-transform duration-200 ${open ? "top-[5px] rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-[1.5px] w-5 bg-text transition-transform duration-200 ${open ? "top-[5px] -rotate-45" : "top-[10px]"}`} />
          </span>
        </button>
      </nav>
      {open && (
        <div id="mobile-menu" className="h-[calc(100dvh-72px)] border-t border-line bg-bg px-6 pt-6 md:hidden">
          <ul className="flex flex-col">
            {[...links, { href: "#contact", label: "Get in touch" }].map((l) => (
              <li key={l.href} className="border-b border-line">
                <a href={l.href} onClick={() => setOpen(false)} className="flex min-h-[60px] items-center text-sub font-semibold">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
