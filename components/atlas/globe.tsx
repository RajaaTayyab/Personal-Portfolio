"use client";

import { useEffect, useRef } from "react";

/**
 * Wireframe globe drawn in 3D on a 2D canvas: Fibonacci-sphere nodes joined
 * to near neighbours, with signal arcs from an Islamabad hub. Structure after
 * 21st.dev's Orbital Sphere. No WebGL or three.js, so it costs almost nothing
 * to load. Leans toward the cursor, pauses off-screen, holds still under
 * prefers-reduced-motion.
 */
type V = [number, number, number];

export function Globe() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const css = (n: string) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
    const ink = css("--text"), acc = css("--accent");

    const N = window.innerWidth < 768 ? 700 : 1200;
    const P: V[] = [];
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), t = i * 2.399963;
      P.push([Math.cos(t) * r, y, Math.sin(t) * r]);
    }
    const lim = (N < 1000 ? 0.15 : 0.115) ** 2;
    const seg: number[] = [];
    for (let i = 0; i < N; i++)
      for (let j = i + 1; j < Math.min(N, i + 50); j++) {
        const dx = P[i][0] - P[j][0], dy = P[i][1] - P[j][1], dz = P[i][2] - P[j][2];
        if (dx * dx + dy * dy + dz * dz < lim) seg.push(i, j);
      }

    const ll = (lat: number, lon: number): V => {
      const a = ((90 - lat) * Math.PI) / 180, b = ((lon + 180) * Math.PI) / 180;
      return [-Math.sin(a) * Math.cos(b), Math.cos(a), Math.sin(a) * Math.sin(b)];
    };
    const hub = ll(33.7, 73.0);
    const arcs = [[51.5, -0.1], [40.7, -74], [25.2, 55.3], [1.35, 103.8], [52.5, 13.4], [37.8, -122.4]].map(([la, lo], k) => {
      const e = ll(la, lo);
      const m: V = [hub[0] + e[0], hub[1] + e[1], hub[2] + e[2]];
      const l = Math.hypot(...m) / 1.45;
      const mid: V = [m[0] / l, m[1] / l, m[2] / l];
      const pts: V[] = [];
      for (let s = 0; s <= 48; s++) {
        const u = s / 48, a = (1 - u) ** 2, b = 2 * (1 - u) * u, c = u * u;
        pts.push([a * hub[0] + b * mid[0] + c * e[0], a * hub[1] + b * mid[1] + c * e[1], a * hub[2] + b * mid[2] + c * e[2]]);
      }
      return { pts, e, o: k * 0.37 };
    });

    let W = 0, H = 0, dpr = 1;
    const size = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio, 2);
      W = r.width; H = r.height;
      canvas.width = W * dpr; canvas.height = H * dpr;
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(canvas);

    const mouse = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => { mouse.x = e.clientX / innerWidth - 0.5; mouse.y = e.clientY / innerHeight - 0.5; };
    window.addEventListener("pointermove", onMove, { passive: true });

    let ry = -1.9, rx = 0.35;
    const proj = new Float32Array(N * 3);
    const project = (p: V, out: Float32Array | number[], o: number, R: number, cx: number, cy: number) => {
      const cy_ = Math.cos(ry), sy = Math.sin(ry), cx_ = Math.cos(rx), sx = Math.sin(rx);
      const x1 = p[0] * cy_ + p[2] * sy, z1 = -p[0] * sy + p[2] * cy_;
      const y2 = p[1] * cx_ - z1 * sx, z2 = p[1] * sx + z1 * cx_;
      const k = 3.6 / (3.6 - z2);
      out[o] = cx + x1 * R * k; out[o + 1] = cy - y2 * R * k; out[o + 2] = z2;
    };

    const draw = (t: number) => {
      const R = Math.min(W, H) * 0.4, cx = W / 2, cy = H / 2;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < N; i++) project(P[i], proj, i * 3, R, cx, cy);
      ctx.lineWidth = 0.7;
      for (const front of [false, true]) {
        ctx.strokeStyle = ink; ctx.globalAlpha = front ? 0.22 : 0.07;
        ctx.beginPath();
        for (let s = 0; s < seg.length; s += 2) {
          const a = seg[s] * 3, b = seg[s + 1] * 3;
          if ((proj[a + 2] + proj[b + 2] > 0) !== front) continue;
          ctx.moveTo(proj[a], proj[a + 1]); ctx.lineTo(proj[b], proj[b + 1]);
        }
        ctx.stroke();
      }
      ctx.fillStyle = ink;
      for (let i = 0; i < N; i++) {
        const z = proj[i * 3 + 2];
        ctx.globalAlpha = z > 0 ? 0.6 : 0.18;
        ctx.fillRect(proj[i * 3] - 0.9, proj[i * 3 + 1] - 0.9, 1.8, 1.8);
      }
      const q = [0, 0, 0];
      const dot = (p: V, r: number) => { project(p, q, 0, R, cx, cy); ctx.globalAlpha = q[2] > -0.2 ? 1 : 0.3; ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, 7); ctx.fill(); };
      ctx.strokeStyle = acc; ctx.fillStyle = acc; ctx.lineWidth = 1.2;
      for (const a of arcs) {
        ctx.globalAlpha = 0.5; ctx.beginPath();
        a.pts.forEach((p, i) => { project(p, q, 0, R, cx, cy); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); });
        ctx.stroke();
        dot(a.e, 2.5);
        dot(a.pts[Math.floor((((t * 0.25 + a.o) % 1)) * 48)], 3.2);
      }
      dot(hub, 4.5);
      ctx.globalAlpha = 1;
    };

    let visible = true, raf = 0;
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; });
    io.observe(canvas);
    const t0 = performance.now();
    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden) return;
      const t = (performance.now() - t0) / 1000;
      ry += (-1.9 + t * 0.05 + mouse.x * 0.35 - ry) * 0.05;
      rx += (0.35 - mouse.y * 0.2 - rx) * 0.05;
      draw(t);
    };
    if (reduce) draw(0.6 / 0.25); else frame();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect(); ro.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="h-full w-full animate-[fade_900ms_ease_backwards]" />;
}
