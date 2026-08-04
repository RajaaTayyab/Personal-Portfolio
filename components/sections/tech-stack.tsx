"use client";

import { useRef } from "react";
import { Brain, Server, Database, Wrench, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { stack } from "@/lib/data";
import { FloatingOrbs } from "@/components/ui/floating-orbs";

const GROUP_META: Record<string, { icon: LucideIcon; color: string; blurb: string }> = {
  "AI / ML": { icon: Brain, color: "#d9825a", blurb: "Models, agents & pipelines" },
  Backend: { icon: Server, color: "#b5814a", blurb: "APIs & services" },
  Databases: { icon: Database, color: "#4a7a63", blurb: "Storage & retrieval" },
  DevOps: { icon: Wrench, color: "#5c7d8a", blurb: "Ship & operate" },
};

function StackCard({ group, items }: { group: string; items: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const meta = GROUP_META[group] ?? GROUP_META["AI / ML"];
  const Icon = meta.icon;

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      className="group relative rounded-2xl p-px overflow-hidden transition-transform duration-300 hover:-translate-y-1.5 h-full"
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(260px circle at var(--mx) var(--my), ${meta.color}55, transparent 70%)`,
        }}
      />
      <div className="absolute inset-px rounded-2xl glass-panel" />

      <div className="relative h-full p-6 rounded-2xl flex flex-col">
        <div className="flex items-center gap-3 mb-1">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
            style={{ background: `${meta.color}1a`, border: `1px solid ${meta.color}33`, color: meta.color }}
          >
            <Icon size={18} strokeWidth={1.75} />
          </div>
          <div>
            <h4 className="font-head text-[15px] font-semibold">{group}</h4>
            <p className="text-muted text-[11px] font-mono">{meta.blurb}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mt-5">
          {items.map((item) => (
            <span
              key={item}
              className="stack-chip font-mono text-[11.5px] px-2.5 py-1.5 rounded-md bg-surface-2 border border-line text-muted transition-all duration-200 hover:text-text"
              style={{ ["--chip-color" as string]: meta.color } as React.CSSProperties}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Marquee() {
  const all = Object.values(stack).flat();
  const loop = [...all, ...all];
  return (
    <div className="mt-8 relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
      <div className="flex gap-3 w-max animate-[marquee_32s_linear_infinite]">
        {loop.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="font-mono text-xs px-3.5 py-2 rounded-full border border-line bg-surface text-muted whitespace-nowrap"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function TechStack() {
  return (
    <section id="stack" className="py-28 relative z-10 overflow-hidden">
      <FloatingOrbs variant="wide" />
      <div className="max-w-[1120px] mx-auto px-7">
        <SectionHeading eyebrow="Tech Stack" title="Tools I build with" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {Object.entries(stack).map(([group, items], i) => (
            <Reveal key={group} delay={i * 0.06}>
              <StackCard group={group} items={items} />
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}>
          <Marquee />
        </Reveal>
      </div>
    </section>
  );
}
