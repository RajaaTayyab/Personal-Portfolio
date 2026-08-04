import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { FloatingOrbs } from "@/components/ui/floating-orbs";

const facts = [
  { label: "Currently at", value: "Air University, ISB" },
  { label: "Degree", value: "BS Software Engineering" },
  { label: "Prior experience", value: "DevOps Intern | Eurus Technologies" },
  { label: "Location", value: "Islamabad, Pakistan" },
];

export function About() {
  return (
    <section id="about" className="py-28 relative z-10 overflow-hidden">
      <FloatingOrbs variant="compact" />
      <div className="max-w-[1120px] mx-auto px-7">
        <SectionHeading
          eyebrow="About"
          title="Building systems which think for themselves."
        />
        <div className="grid grid-cols-1 md:grid-cols-[1.3fr_1fr] gap-14">
          <Reveal className="space-y-4 text-[15.5px] text-muted max-w-xl">
            <p>
              I&apos;m a <strong className="text-text font-medium">Software Engineering student</strong> at
              Air University Islamabad with a relentless focus on{" "}
              <strong className="text-text font-medium">agentic AI systems and LLM integration</strong>. My
              work spans from designing self-improving AI agents to architecting scalable backend
              pipelines.
            </p>
            <p>
              Beyond code, I&apos;ve spent time in <strong className="text-text font-medium">DevOps</strong>{" "}
              configuring CI/CD pipelines, Docker environments, and cloud deployments giving me an
              end-to-end perspective that most AI engineers lack.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="glass-panel rounded-2xl divide-y divide-line/60 overflow-hidden">
              {facts.map((f) => (
                <div key={f.label} className="flex items-center justify-between px-5 py-4 text-sm">
                  <span className="text-muted font-mono text-xs uppercase tracking-wider">{f.label}</span>
                  <span className="text-text font-medium text-right">{f.value}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
