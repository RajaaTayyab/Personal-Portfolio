"use client";

import { useRef } from "react";
import { Download, Award, GraduationCap, ExternalLink } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { FloatingOrbs } from "@/components/ui/floating-orbs";
import { certifications, education } from "@/lib/data";

function GlowCard({ children, color = "#d9825a" }: { children: React.ReactNode; color?: string }) {
  const ref = useRef<HTMLDivElement>(null);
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
      className="group relative rounded-2xl p-px overflow-hidden transition-transform duration-300 hover:-translate-y-1 h-full"
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `radial-gradient(240px circle at var(--mx) var(--my), ${color}55, transparent 70%)` }}
      />
      <div className="absolute inset-px rounded-2xl glass-panel" />
      <div className="relative h-full p-6 rounded-2xl">{children}</div>
    </div>
  );
}

export function Resume() {
  return (
    <section id="resume" className="py-28 relative z-10 overflow-hidden">
      <FloatingOrbs variant="compact" />
      <div className="max-w-[1120px] mx-auto px-7">
        <SectionHeading
          eyebrow="Resume"
          title="Credentials & education"
          sub="The formal record, for anyone who wants the short version."
        />

        <div className="flex justify-start mb-10">
          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 font-medium text-sm px-5 py-3 rounded-lg bg-accent text-[#1c0f08] transition-all hover:bg-[#e3956f] hover:-translate-y-0.5"
          >
            <Download size={16} strokeWidth={2} />
            Download résumé (PDF)
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* certifications */}
          <Reveal>
            <GlowCard color="#d9825a">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                  <Award size={18} strokeWidth={1.75} />
                </div>
                <h3 className="font-head text-[16px] font-semibold">Certifications</h3>
              </div>
              <ul className="space-y-3">
                {certifications.map((c) => (
                  <li key={c.name} className="pb-3 border-b border-line last:border-none last:pb-0">
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-3"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                      <div className="flex-1">
                        <div className="text-text text-sm font-medium flex items-center gap-1.5 group-hover:text-accent transition-colors">
                          {c.name}
                          <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <div className="text-muted text-xs font-mono mt-0.5">{c.issuer}</div>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </GlowCard>
          </Reveal>

          {/* education */}
          <Reveal delay={0.08}>
            <GlowCard color="#b5814a">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-lg bg-accent-2/10 border border-accent-2/20 flex items-center justify-center text-accent-2">
                  <GraduationCap size={18} strokeWidth={1.75} />
                </div>
                <h3 className="font-head text-[16px] font-semibold">Education</h3>
              </div>
              <ul className="space-y-3">
                {education.map((e) => (
                  <li key={e.school + e.degree} className="flex items-start gap-3 pb-3 border-b border-line last:border-none last:pb-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-2 mt-2 shrink-0" />
                    <div>
                      <div className="text-text text-sm font-medium">{e.degree}</div>
                      <div className="text-muted text-xs font-mono mt-0.5">{e.school} · {e.period}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </GlowCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}