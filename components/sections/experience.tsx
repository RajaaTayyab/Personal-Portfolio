import { experience } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";

export function Experience() {
  return (
    <section id="experience" className="border-t border-line py-24 lg:py-32">
      <div className="mx-auto max-w-wrap px-6">
        <SectionHeading title="Experience" sub="Three roles across product engineering, applied AI and infrastructure, newest first." />
        <ol>
          {experience.map((e) => (
            <li key={e.company} className="grid gap-6 border-t border-line py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] lg:gap-16">
              <div>
                <h3 className="text-sub font-semibold">{e.role}</h3>
                <p className="mt-2 text-lead font-medium text-accent">{e.company}</p>
                <p className="mt-2 text-meta text-muted">{e.period} · {e.type}</p>
              </div>
              <div>
                {"project" in e && e.project && (
                  <div className="mb-8 rounded-xl border border-line bg-surface p-6">
                    <p className="text-lead font-semibold">{e.project.title}</p>
                    <p className="mt-1 text-meta text-muted">{e.project.stack.join(" · ")}</p>
                    <p className="mt-3 max-w-[62ch] text-muted">{e.project.summary}</p>
                  </div>
                )}
                <ul className="grid gap-x-10 gap-y-4 md:grid-cols-2">
                  {e.points.map((p) => (
                    <li key={p} className="border-t border-line pt-4 text-muted">{p}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
