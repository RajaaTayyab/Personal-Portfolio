import type { Flow } from "@/lib/data";

/* in → four steps → out. "fan": steps run in parallel. "chain": steps run one after another. */
export function FlowDiagram({ flow }: { flow: Flow }) {
  const { kind, from, nodes, to } = flow;
  const ys = nodes.map((_, i) => 40 + i * 80);
  const box = (x: number, y: number, w: number, label: string, key: string, strong = false) => (
    <g key={key}>
      <rect x={x} y={y} width={w} height="40" rx="8" fill={strong ? "var(--accent)" : "var(--surface)"} stroke={strong ? "none" : "var(--line)"} />
      <text x={x + w / 2} y={y + 25} textAnchor="middle" fontSize={label.length > 12 ? 12 : 14} fontWeight={strong ? 600 : 400} fill={strong ? "var(--on-accent)" : "var(--text)"}>{label}</text>
    </g>
  );
  const wire = (d: string, i: number) => (
    <g key={d}>
      <path d={d} fill="none" stroke="var(--line)" strokeWidth="1.5" />
      <path d={d} fill="none" stroke="var(--accent)" strokeWidth="1.5" className="flow" style={{ animationDelay: `${i * 0.2}s` }} />
    </g>
  );
  const wires =
    kind === "fan"
      ? [
          ...ys.map((y) => `M124 170 C 170 170, 170 ${y + 20}, 200 ${y + 20}`),
          ...ys.map((y) => `M328 ${y + 20} C 362 ${y + 20}, 362 170, 396 170`),
        ]
      : [
          `M124 170 C 165 170, 160 ${ys[0] + 20}, 200 ${ys[0] + 20}`,
          ...ys.slice(1).map((y) => `M264 ${y - 40} L 264 ${y}`),
          `M328 ${ys[3] + 20} C 368 ${ys[3] + 20}, 362 170, 396 170`,
        ];
  return (
    <svg viewBox="0 0 520 340" role="img" aria-label={`${from} → ${nodes.join(kind === "fan" ? ", " : " → ")} → ${to}`} className="h-auto w-full">
      {wires.map(wire)}
      {box(20, 150, 104, from, "from")}
      {nodes.map((n, i) => box(200, ys[i], 128, n, n))}
      {box(396, 150, 104, to, "to", true)}
    </svg>
  );
}
