"use client";

import { useRef } from "react";
import { Bot, Network, Cloud, Workflow, ArrowRight, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { FloatingOrbs } from "@/components/ui/floating-orbs";

const services: {
  icon: LucideIcon;
  tag: string;
  title: string;
  desc: string;
  features: string[];
  color: string;
}[] = [
  {
    icon: Bot,
    tag: "Agent Systems",
    title: "Multi-agent AI apps",
    desc: "Orchestrated agent systems wired into real APIs and data.",
    features: ["Tool Use & ReAct agents", "Prompt chaining pipelines", "Reflection & self-improvement loops"],
    color: "#d9825a",
  },
  {
    icon: Network,
    tag: "RAG & Retrieval",
    title: "Knowledge pipelines",
    desc: "Grounded Q&A over your own data, deployed as a production API.",
    features: ["Document ingestion & chunking", "Vector search (Pinecone)", "FastAPI backend, zero hallucination"],
    color: "#b5814a",
  },
  {
    icon: Cloud,
    tag: "Infrastructure",
    title: "DevOps & deployment",
    desc: "Get projects from laptop to production, reliably.",
    features: ["Docker & Compose environments", "CI/CD (Jenkins, GitHub Actions)", "Reverse-proxy & networking setup"],
    color: "#5c7d8a",
  },
  {
    icon: Workflow,
    tag: "Automation",
    title: "Workflow automations",
    desc: "Connect apps, APIs, and human steps into reliable no-code/low-code flows.",
    features: ["n8n orchestration", "Webhook & API integrations", "CRM/support/ops workflow automation"],
    color: "#9c6fdd",
  },
];

function ServiceCard({ s, index }: { s: (typeof services)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const Icon = s.icon;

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
        style={{ background: `radial-gradient(280px circle at var(--mx) var(--my), ${s.color}55, transparent 70%)` }}
      />
      <div className="absolute inset-px rounded-2xl glass-panel" />

      <div className="relative h-full p-6 rounded-2xl flex flex-col">
        <div className="flex items-center justify-between mb-5">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
            style={{ background: `${s.color}1a`, border: `1px solid ${s.color}33`, color: s.color }}
          >
            <Icon size={20} strokeWidth={1.75} />
          </div>
          <span className="font-mono text-2xl font-semibold text-line group-hover:text-line/70 transition-colors">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <div className="font-mono text-[11px] text-muted uppercase tracking-wider mb-2">{s.tag}</div>
        <h3 className="font-head text-[19px] font-semibold mb-2.5">{s.title}</h3>
        <p className="text-muted text-sm mb-4">{s.desc}</p>

        {/* feature list — revealed on hover via max-height/opacity, no layout jump */}
        <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-300 ease-out">
          <ul className="overflow-hidden min-h-0 space-y-2 pt-1 border-t border-line/60 group-hover:border-line/60 group-hover:mt-2">
            {s.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-xs text-muted pt-2">
                <span className="w-1 h-1 rounded-full mt-1.5 shrink-0" style={{ background: s.color }} />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function Services() {
  return (
    <section id="services" className="py-28 relative z-10 overflow-hidden">
      <FloatingOrbs variant="default" />
      <div className="max-w-[1120px] mx-auto px-7">
        <SectionHeading
          eyebrow="Services"
          title="How I can help"
          sub="Hover a card for specifics. Or just tell me what you're building."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <ServiceCard s={s} index={i} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="relative rounded-2xl p-px overflow-hidden">
            <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent,#d9825a,transparent_35%)] opacity-40 animate-[spin_6s_linear_infinite]" />
            <div className="relative glass-panel rounded-2xl px-8 py-7 flex flex-col sm:flex-row items-center justify-between gap-5">
              <div>
                <div className="font-head text-lg font-semibold">Have something specific in mind?</div>
                <p className="text-muted text-sm mt-1">Tell me what you're building and I'll tell you if I'm the right fit.</p>
              </div>
              <Button href="#contact" variant="primary" className="shrink-0">
                Start a conversation <ArrowRight size={16} />
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
