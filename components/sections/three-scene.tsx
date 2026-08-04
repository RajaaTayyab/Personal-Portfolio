"use client";

import { Suspense, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";

const NODE_COUNT = 42;
const CONNECT_DISTANCE = 1.65;
const RADIUS = 2.2;

type Edge = [THREE.Vector3, THREE.Vector3];

/**
 * Neural network mesh: nodes on a sphere, connected wherever two nodes fall
 * within CONNECT_DISTANCE (real distance-threshold graph). Isolated nodes
 * get force-connected to their nearest neighbor so the mesh never looks
 * sparse/broken on a random reload. Additive blending + bloom make the
 * lines and nodes actually glow instead of sitting flat.
 */
function NeuralMesh() {
  const groupRef = useRef<THREE.Group>(null);

  const { nodePositions, edgeList, edgePositions } = useMemo(() => {
    const nodes: THREE.Vector3[] = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      const r = RADIUS * (0.75 + Math.random() * 0.25);
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      nodes.push(
        new THREE.Vector3(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta),
          r * Math.cos(phi)
        )
      );
    }

    const nodeArr = new Float32Array(nodes.length * 3);
    nodes.forEach((n, i) => {
      nodeArr[i * 3] = n.x;
      nodeArr[i * 3 + 1] = n.y;
      nodeArr[i * 3 + 2] = n.z;
    });

    const edges: Edge[] = [];
    const connectionCount = new Array(nodes.length).fill(0);
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < CONNECT_DISTANCE) {
          edges.push([nodes[i], nodes[j]]);
          connectionCount[i]++;
          connectionCount[j]++;
        }
      }
    }

    // guarantee every node has at least one edge — connect isolated nodes
    // to their single nearest neighbor so the mesh never looks broken/sparse
    for (let i = 0; i < nodes.length; i++) {
      if (connectionCount[i] === 0) {
        let nearest = -1;
        let nearestDist = Infinity;
        for (let j = 0; j < nodes.length; j++) {
          if (i === j) continue;
          const d = nodes[i].distanceTo(nodes[j]);
          if (d < nearestDist) {
            nearestDist = d;
            nearest = j;
          }
        }
        if (nearest !== -1) {
          edges.push([nodes[i], nodes[nearest]]);
          connectionCount[i]++;
        }
      }
    }

    const edgeArr = new Float32Array(edges.length * 6);
    edges.forEach(([a, b], i) => {
      edgeArr[i * 6] = a.x;
      edgeArr[i * 6 + 1] = a.y;
      edgeArr[i * 6 + 2] = a.z;
      edgeArr[i * 6 + 3] = b.x;
      edgeArr[i * 6 + 4] = b.y;
      edgeArr[i * 6 + 5] = b.z;
    });

    return { nodePositions: nodeArr, edgeList: edges, edgePositions: edgeArr };
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.12;
    const targetX = state.pointer.y * 0.25;
    const targetY = state.pointer.x * 0.25;
    groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.03;
    groupRef.current.rotation.z += (targetY * 0.3 - groupRef.current.rotation.z) * 0.03;
  });

  return (
    <group ref={groupRef}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[edgePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#d9825a" transparent opacity={0.32} blending={THREE.AdditiveBlending} depthWrite={false} />
      </lineSegments>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#e3956f"
          size={0.055}
          transparent
          opacity={0.95}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <DataPulses edges={edgeList} />
    </group>
  );
}

// Small bright points that travel along a random edge, like a signal firing
// through the network. A handful run concurrently, each with its own timer.
function DataPulses({ edges }: { edges: Edge[] }) {
  const PULSE_COUNT = 5;
  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);
  const pulseState = useRef(
    Array.from({ length: PULSE_COUNT }, () => ({
      edge: edges[Math.floor(Math.random() * edges.length)],
      t: Math.random(),
      speed: 0.25 + Math.random() * 0.2,
    }))
  );

  useFrame((_, delta) => {
    pulseState.current.forEach((p, i) => {
      p.t += delta * p.speed;
      if (p.t >= 1) {
        p.t = 0;
        p.edge = edges[Math.floor(Math.random() * edges.length)];
      }
      const mesh = meshRefs.current[i];
      if (mesh && p.edge) {
        const [a, b] = p.edge;
        mesh.position.lerpVectors(a, b, p.t);
      }
    });
  });

  return (
    <>
      {pulseState.current.map((_, i) => (
        <mesh key={i} ref={(el) => { meshRefs.current[i] = el; }}>
          <sphereGeometry args={[0.045, 8, 8]} />
          <meshBasicMaterial color="#ffb28a" transparent opacity={0.95} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      ))}
    </>
  );
}

// Loose outer cloud of drifting particles for extra depth behind the mesh.
function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const count = 140;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3.4 + Math.random() * 0.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (pointsRef.current) pointsRef.current.rotation.y -= delta * 0.04;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#5c7d8a"
        size={0.03}
        transparent
        opacity={0.45}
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
      {/* depth-based fade: nodes/edges near the far clip fog out toward bg color */}
      <fog attach="fog" args={["#141210", 3.5, 8]} />
      <ambientLight intensity={0.6} />
      <NeuralMesh />
      <ParticleField />
      <EffectComposer>
        <Bloom mipmapBlur intensity={0.9} luminanceThreshold={0.15} luminanceSmoothing={0.3} radius={0.6} />
      </EffectComposer>
    </>
  );
}

/**
 * Self-contained 3D hero visual — no external account, scene file, or
 * network dependency (aside from the three.js/R3F bundle itself).
 */
export function ThreeScene() {
  return (
    <Suspense
      fallback={<div className="w-full h-full min-h-[420px] rounded-2xl glass-panel animate-pulse" />}
    >
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
        <Scene />
      </Canvas>
    </Suspense>
  );
}
