"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/* Rows marked data-preview="<index>" show the matching diagram in a card that trails the cursor.
   Pointer devices only; touch users get the plain list. */
export function ProjectPreview({ diagrams, children }: { diagrams: ReactNode[]; children: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const el = wrap.current, c = card.current;
    if (!el || !c || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0;
    const tick = () => {
      x += (tx - x) * 0.18; y += (ty - y) * 0.18;
      c.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      const row = (e.target as HTMLElement).closest<HTMLElement>("[data-preview]");
      setActive(row ? Number(row.dataset.preview) : null);
      tx = e.clientX + 28; ty = e.clientY - 150;
      if (tx + 380 > innerWidth) tx = e.clientX - 408;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const leave = () => setActive(null);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div ref={wrap}>
      {children}
      <div ref={card} aria-hidden className="preview-card pointer-events-none fixed left-0 top-0 z-40 hidden w-[380px] md:block">
        <div className={`preview-inner rounded-2xl border border-line bg-surface p-4 shadow-[0_30px_60px_-30px_rgba(21,23,26,.35)] ${active !== null ? "is-on" : ""}`}>
          {diagrams.map((d, i) => (
            <div key={i} className={i === active ? "block" : "hidden"}>{d}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
