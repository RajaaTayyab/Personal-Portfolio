"use client";

import { Suspense } from "react";
import dynamic from "next/dynamic";

// Real code-splitting: this pulls Three.js/R3F into their own chunk,
// loaded only after hydration, exactly like the hero's ThreeScene does.
const Ambient3DCanvas = dynamic(() => import("@/components/layout/ambient-3d-canvas"), {
  ssr: false,
});

/**
 * Fixed full-viewport 3D layer sitting behind every section as the page
 * scrolls (position: fixed, -z-20 — below the per-section FloatingOrbs and
 * the CSS grid). Skipped entirely for prefers-reduced-motion.
 */
export function Ambient3DBackground() {
  return (
    <div className="fixed inset-0 -z-20 pointer-events-none opacity-70 motion-reduce:hidden">
      <Suspense fallback={null}>
        <Ambient3DCanvas />
      </Suspense>
    </div>
  );
}
