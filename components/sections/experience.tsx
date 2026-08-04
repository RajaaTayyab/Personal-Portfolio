import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { experience } from "@/lib/data";
import { FloatingOrbs } from "@/components/ui/floating-orbs";

export function Experience() {
  return (
    <section id="experience" className="py-28 relative z-10 overflow-hidden">
      <FloatingOrbs variant="compact" />
      <div className="max-w-[1120px] mx-auto px-7">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've worked"
        />
        <div className="relative pl-9">
          <div className="absolute left-[9px] top-1.5 bottom-1.5 w-0.5 bg-gradient-to-b from-accent to-accent-2 opacity-40" />
          {experience.map((job) => (
            <Reveal key={job.company} className="relative pb-0">
              <div className="absolute -left-9 top-1 w-5 h-5 rounded-full bg-bg border-2 border-accent" />
              <div className="absolute -left-[29px] top-[11px] w-1.5 h-1.5 rounded-full bg-accent" />
              <div className="bg-surface border border-line rounded-[10px] p-6 md:p-7">
                <div className="font-head text-lg font-semibold">
                  {job.role} | {job.company}
                </div>
                <div className="font-mono text-xs text-accent-2 my-1.5 mb-3.5">{job.period}</div>
                <ul className="space-y-2">
                  {job.points.map((p) => (
                    <li key={p} className="pl-4 relative text-muted text-[14.5px] before:content-['▸'] before:absolute before:left-0 before:text-accent">
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
