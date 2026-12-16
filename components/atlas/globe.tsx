"use client";

import { useEffect, useRef } from "react";

/**
 * Wireframe globe: 1,400 Fibonacci-sphere nodes joined to near neighbours,
 * with signal arcs from an Islamabad hub. Structure after 21st.dev's Orbital
 * Sphere; written directly in three.js. Pauses off-screen; static under
 * prefers-reduced-motion.
 */
export function Globe() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let disposed = false;
    let cleanup = () => {};

    import("three").then((THREE) => {
      if (disposed) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      } catch {
        return; // no WebGL: the hero reads fine without the globe
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
      camera.position.set(0, 0, 8);

      const css = (n: string) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
      const g = new THREE.Group();
      scene.add(g);
      const R = 2.2, N = 1400;
      const P: InstanceType<typeof THREE.Vector3>[] = [];
      for (let i = 0; i < N; i++) {
        const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), t = i * 2.399963;
        P.push(new THREE.Vector3(Math.cos(t) * r * R, y * R, Math.sin(t) * r * R));
      }
      g.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints(P),
        new THREE.PointsMaterial({ color: new THREE.Color(css("--text")), size: 2 * renderer.getPixelRatio(), sizeAttenuation: false, transparent: true, opacity: 0.55 })));
      const seg: InstanceType<typeof THREE.Vector3>[] = [];
      for (let i = 0; i < N; i++) for (let j = i + 1; j < Math.min(N, i + 60); j++) if (P[i].distanceTo(P[j]) < 0.24) seg.push(P[i], P[j]);
      g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(seg),
        new THREE.LineBasicMaterial({ color: new THREE.Color(css("--line")), transparent: true, opacity: 0.9 })));

      const ll = (lat: number, lon: number) => {
        const a = ((90 - lat) * Math.PI) / 180, b = ((lon + 180) * Math.PI) / 180;
        return new THREE.Vector3(-R * Math.sin(a) * Math.cos(b), R * Math.cos(a), R * Math.sin(a) * Math.sin(b));
      };
      const acc = new THREE.Color(css("--accent"));
      const dot = (rad: number) => new THREE.Mesh(new THREE.SphereGeometry(rad, 12, 12), new THREE.MeshBasicMaterial({ color: acc }));
      const hub = ll(33.7, 73.0);
      const h = dot(0.06); h.position.copy(hub); g.add(h);
      const arcs = [[51.5, -0.1], [40.7, -74], [25.2, 55.3], [1.35, 103.8], [52.5, 13.4], [37.8, -122.4]].map(([la, lo], k) => {
        const e = ll(la, lo);
        const m = hub.clone().add(e).multiplyScalar(0.5).normalize().multiplyScalar(R * 1.45);
        const c = new THREE.QuadraticBezierCurve3(hub, m, e);
        g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(c.getPoints(64)), new THREE.LineBasicMaterial({ color: acc, transparent: true, opacity: 0.45 })));
        const p = dot(0.04); g.add(p);
        const end = dot(0.03); end.position.copy(e); g.add(end);
        return { c, p, o: k * 0.37 };
      });
      g.rotation.set(0.35, -1.9, 0);

      const mouse = { x: 0, y: 0 };
      const onMove = (e: PointerEvent) => { mouse.x = e.clientX / innerWidth - 0.5; mouse.y = e.clientY / innerHeight - 0.5; };
      window.addEventListener("pointermove", onMove, { passive: true });

      const size = () => {
        const r = canvas.getBoundingClientRect();
        renderer.setSize(r.width, r.height, false);
        camera.aspect = r.width / Math.max(r.height, 1);
        camera.updateProjectionMatrix();
      };
      size();
      const ro = new ResizeObserver(size);
      ro.observe(canvas);

      let visible = true, raf = 0;
      const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; });
      io.observe(canvas);
      const t0 = performance.now();
      const frame = () => {
        raf = requestAnimationFrame(frame);
        if (!visible) return;
        const t = (performance.now() - t0) / 1000;
        g.rotation.y += (-1.9 + t * 0.05 + mouse.x * 0.35 - g.rotation.y) * 0.05;
        g.rotation.x += (0.35 - mouse.y * 0.2 - g.rotation.x) * 0.05;
        arcs.forEach((a) => a.p.position.copy(a.c.getPoint((t * 0.25 + a.o) % 1)));
        renderer.render(scene, camera);
      };
      if (reduce) {
        arcs.forEach((a) => a.p.position.copy(a.c.getPoint(0.6)));
        renderer.render(scene, camera);
      } else frame();

      cleanup = () => {
        cancelAnimationFrame(raf);
        io.disconnect(); ro.disconnect();
        window.removeEventListener("pointermove", onMove);
        renderer.dispose();
      };
    });
    return () => { disposed = true; cleanup(); };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="h-full w-full" />;
}
