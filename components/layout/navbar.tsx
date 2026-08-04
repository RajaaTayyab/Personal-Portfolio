"use client";

import { useRef, type MouseEvent } from "react";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#stack", label: "Stack" },
  { href: "#resume", label: "Resume" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

function MagneticLink({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  const ref = useRef<HTMLAnchorElement>(null);

  function handleMove(e: MouseEvent<HTMLAnchorElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
  }
  function handleLeave() {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  }

  return (
    <a
      ref={ref}
      href={href}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={className + " inline-block will-change-transform transition-transform duration-150"}
    >
      {children}
    </a>
  );
}

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-line bg-bg/60 backdrop-blur-md">
      <div className="max-w-[1120px] mx-auto px-7 h-16 flex items-center justify-between">
        <a href="#main" className="font-mono text-sm flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent shadow-[0_0_12px_#d9825a] animate-pulse2" />
          tayyab.dev
        </a>
        <div className="hidden md:flex gap-8 text-sm text-muted">
          {links.map((l) => (
            <MagneticLink key={l.href} href={l.href} className="transition-colors hover:text-text">
              {l.label}
            </MagneticLink>
          ))}
        </div>
        <MagneticLink
          href="#contact"
          className="font-mono text-xs px-4 py-2 border border-line rounded-md transition-colors hover:border-accent hover:bg-accent/10"
        >
          Let&apos;s talk
        </MagneticLink>
      </div>
    </nav>
  );
}
