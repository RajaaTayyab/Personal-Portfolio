import { experience } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";

export function Experience() {
  return (
    <section id="experience" className="border-t border-line py-24 lg:py-32">
      <div className="mx-auto max-w-wrap px-6">
        <SectionHeading title="Experience" sub="Three roles across product engineering, applied AI and infrastructure, newest first." />
        <ol className="relative">
          {/* timeline rail */}
          <span aria-hidden className="tl-rail absolute bottom-6 left-[15px] top-2 w-px bg-line lg:left-[calc(33%+3px)]" data-reveal />
          {experience.map((e, i) => (
            <li
              key={e.company}
              data-reveal
              style={{ ["--d" as string]: `${i * 90}ms` }}
              className="xp group relative grid gap-6 pb-16 pl-12 last:pb-0 lg:grid-cols-[33%_1fr] lg:gap-0 lg:pl-0"
            >
              {/* sticky role column */}
              <div className="lg:pr-14">
                <div className="lg:sticky lg:top-28">
                  <p className="font-mono text-meta tabular-nums text-muted">0{experience.length - i} / 0{experience.length}</p>
                  <h3 className="mt-3 text-sub font-semibold">{e.role}</h3>
                  <p className="mt-1 text-lead font-medium text-accent">{e.company}</p>
                  <p className="mt-3 inline-flex items-center gap-2 text-meta text-muted">
                    {i === 0 && <span className="live-dot" aria-hidden />}
                    {e.period} · {e.type}
                  </p>
                </div>
              </div>

              {/* node on the rail */}
              <span aria-hidden className="xp-node absolute left-[9px] top-[38px] h-[13px] w-[13px] rounded-full border-2 border-accent bg-bg lg:left-[calc(33%-3px)]" />

              <div className="lg:pl-14">
                <div className="xp-card rounded-2xl border border-line bg-surface p-6 sm:p-8">
                  {"project" in e && e.project && (
                    <div className="mb-6 border-b border-line pb-6">
                      <p className="text-meta font-semibold uppercase tracking-[0.08em] text-accent">Flagship project</p>
                      <p className="mt-2 text-lead font-semibold">{e.project.title}</p>
                      <p className="mt-2 max-w-[62ch] text-muted">{e.project.summary}</p>
                    </div>
                  )}
                  <ul className="grid gap-4">
                    {e.points.map((p) => (
                      <li key={p} className="xp-point relative pl-6 text-muted">
                        {p}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tools used">
                    {e.tags.map((t) => (
                      <li key={t} className="chip">{t}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
