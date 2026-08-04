"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { ReactNode, useRef, MouseEvent } from "react";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  external?: boolean;
  className?: string;
}

/**
 * Magnetic hover: the button physically nudges toward the cursor within its
 * bounds (~30% of pointer offset), then springs back on mouseleave. Subtle
 * by design — a few px of pull reads as premium, more than that reads as
 * broken hit-testing.
 */
export function Button({ href, children, variant = "primary", external, className }: ButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const base =
    "inline-flex items-center gap-2 font-medium text-sm px-5 py-3 rounded-lg transition-[background-color,border-color,box-shadow,transform] duration-200 will-change-transform";
  const variants = {
    primary: "bg-accent text-[#1c0f08] hover:bg-[#e3956f]",
    ghost: "border border-line text-text hover:border-accent hover:bg-accent/10",
  };

  const props = external ? { target: "_blank", rel: "noopener noreferrer" } : {};

  function handleMove(e: MouseEvent<HTMLAnchorElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
  }

  function handleLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translate(0, 0)";
  }

  return (
    <Link
      ref={ref}
      href={href}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={cn(base, variants[variant], className)}
      {...props}
    >
      {children}
    </Link>
  );
}
