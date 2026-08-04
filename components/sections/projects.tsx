"use client";

import { useRef } from "react";
import { Bot, Database, MessagesSquare, Network, ShieldCheck, Siren, Sparkles, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { FloatingOrbs } from "@/components/ui/floating-orbs";
import { projects } from "@/lib/data";

const ICONS: Record<string, LucideIcon> = {
  "Multi-Agent · Agentic AI": Bot,
  "Data Analytics · Business Intelligence": Database,
  "RAG · Vector Search · LLM": MessagesSquare,
  "Agentic AI · LLM Orchestration": Network,
  "FullStack · Computer Vision": ShieldCheck,
  "Multi-Agent · Event-Driven": Siren,
  "Generative AI Design Pattern": Sparkles,
};

function ProjectCard({ project, index }: { project: (typeof projects)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const Icon = ICONS[project.tag] ?? Bot;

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
      className="group relative h-full rounded-2xl p-px overflow-hidden transition-transform duration-300 hover:-translate-y-1.5"
    >
      {/* cursor-tracking gradient border */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(280px circle at var(--mx) var(--my), rgba(217,130,90,0.55), rgba(181,129,74,0.25) 40%, transparent 70%)",
        }}
      />
      <div className="absolute inset-px rounded-2xl glass-panel" />

      <div className="relative h-full flex flex-col p-6 rounded-2xl">
        {/* top accent line */}
        <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />

        <div className="flex items-start justify-between mb-4">
          <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
            <Icon size={18} strokeWidth={1.75} />
          </div>
          <span className="font-mono text-[11px] text-muted mt-1.5">{String(index + 1).padStart(2, "0")}</span>
        </div>

        <div className="font-mono text-[11px] text-accent uppercase tracking-wider mb-2 leading-relaxed">
          {project.tag} · {project.date}
        </div>
        <h3 className="font-head text-[19px] font-semibold mb-2.5 leading-snug">{project.title}</h3>
        <p className="text-muted text-sm mb-4 flex-1 leading-relaxed">{project.description}</p>

        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.stack.map((s) => (
            <span
              key={s}
              className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-surface-2 border border-line text-muted"
            >
              {s}
            </span>
          ))}
        </div>

        <div className="flex gap-4 text-[13px] font-mono pt-4 border-t border-line">
          <a
            href={project.codeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-2 border-b border-transparent hover:border-accent-2 transition-colors"
          >
            Code ↗
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-2 border-b border-transparent hover:border-accent-2 transition-colors"
            >
              Live demo ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-28 relative z-10 overflow-hidden">
      <FloatingOrbs variant="default" />
      <div className="max-w-[1120px] mx-auto px-7">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work"
          sub="Agentic systems, retrieval pipelines, and data products built end to end."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06} className="h-full">
              <ProjectCard project={p} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
