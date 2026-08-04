"use client";

import { useEffect, useState } from "react";

type Orb = {
  color: string;
  size: number;
  left?: string;
  right?: string;
  top?: string;
  bottom?: string;
  opacity: number;
  parallaxX: number;
  parallaxY: number;
  blur: number;
};

const PALETTE = { terracotta: "#d9825a", copper: "#b5814a", slate: "#5c7d8a" };

/**
 * Ambient depth layer: soft blurred gradient spheres that drift a few px
 * on mouse move, sitting behind section content at -z-10. Cheap
 * depth-of-field illusion, no WebGL. Reused across every section with a
 * different orb layout so each feels distinct but consistent.
 */
export function FloatingOrbs({ variant = "default" }: { variant?: "default" | "compact" | "wide" }) {
  const [pos, setPos] = useState({ x: 0.5, y: 0.5 });

  useEffect(() => {
    function handleMove(e: MouseEvent) {
      setPos({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight });
    }
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  const layouts: Record<string, Orb[]> = {
    default: [
      { color: PALETTE.terracotta, size: 420, left: "8%", top: "10%", opacity: 0.25, parallaxX: -40, parallaxY: -30, blur: 100 },
      { color: PALETTE.copper, size: 380, right: "6%", top: "35%", opacity: 0.2, parallaxX: 50, parallaxY: 35, blur: 110 },
      { color: PALETTE.slate, size: 320, left: "40%", bottom: "0%", opacity: 0.12, parallaxX: -25, parallaxY: 20, blur: 100 },
    ],
    compact: [
      { color: PALETTE.copper, size: 300, right: "10%", top: "5%", opacity: 0.18, parallaxX: 30, parallaxY: -20, blur: 90 },
      { color: PALETTE.slate, size: 260, left: "5%", bottom: "10%", opacity: 0.14, parallaxX: -22, parallaxY: 18, blur: 90 },
    ],
    wide: [
      { color: PALETTE.terracotta, size: 460, left: "2%", top: "0%", opacity: 0.16, parallaxX: -35, parallaxY: -22, blur: 120 },
      { color: PALETTE.copper, size: 400, right: "0%", bottom: "5%", opacity: 0.16, parallaxX: 40, parallaxY: 28, blur: 120 },
    ],
  };

  const orbs = layouts[variant];

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none [perspective:1000px]">
      {orbs.map((o, i) => (
        <div
          key={i}
          className="absolute rounded-full transition-transform duration-[1200ms] ease-out"
          style={{
            width: o.size,
            height: o.size,
            left: o.left,
            right: o.right,
            top: o.top,
            bottom: o.bottom,
            opacity: o.opacity,
            filter: `blur(${o.blur}px)`,
            background: `radial-gradient(circle, ${o.color}, transparent 70%)`,
            transform: `translate3d(${(pos.x - 0.5) * o.parallaxX}px, ${(pos.y - 0.5) * o.parallaxY}px, 0)`,
          }}
        />
      ))}
    </div>
  );
}
