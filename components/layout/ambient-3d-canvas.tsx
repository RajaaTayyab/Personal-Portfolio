"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Sparse, dim, slow-drifting field of points behind the entire page.
// Deliberately cheap: no bloom, no postprocessing, low point count — the
// hero already carries the "heavy" 3D moment, this just adds continuity
// as you scroll so the rest of the page doesn't feel visually flat.
function DriftField() {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const count = 90;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 16;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 16;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.015;
    ref.current.rotation.x += delta * 0.006;
    ref.current.position.x += (state.pointer.x * 0.3 - ref.current.position.x) * 0.01;
    ref.current.position.y += (state.pointer.y * 0.2 - ref.current.position.y) * 0.01;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#b5814a"
        size={0.045}
        transparent
        opacity={0.35}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Scene() {
  return (
    <>
      <fog attach="fog" args={["#141210", 4, 12]} />
      <DriftField />
    </>
  );
}

/** Default export required for next/dynamic's file-path import pattern to code-split this correctly. */
export default function Ambient3DCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 50 }}
      dpr={[1, 1.25]}
      gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
    >
      <Scene />
    </Canvas>
  );
}
