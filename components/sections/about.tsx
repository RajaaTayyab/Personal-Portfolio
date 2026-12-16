import { SectionHeading } from "@/components/ui/section-heading";

const facts = [
  ["Now", "Full Stack Engineer, Rplced (part-time)"],
  ["Before", "AI Engineering Intern, GrowthRise Solutions · DevOps Intern, Eurus Technologies"],
  ["Studying", "BS Software Engineering, Air University, to Aug 2027"],
  ["Based in", "Islamabad, Pakistan"],
];

export function About() {
  return (
    <section id="about" className="border-t border-line py-24 lg:py-32">
      <div className="mx-auto max-w-wrap px-6">
        <SectionHeading title="About" />
        <div className="grid gap-14 lg:grid-cols-[1.15fr_1fr]">
          <div data-reveal className="max-w-[62ch] space-y-5 text-lead text-muted">
            <p>
              I&apos;m a <b className="font-semibold text-text">Full Stack Engineer at Rplced</b> and a Software Engineering
              student at Air University, Islamabad. I work across the whole product: the React and TypeScript interface,
              the Python or Node service behind it, and the LLM features in the middle.
            </p>
            <p>
              My focus is <b className="font-semibold text-text">agentic AI and LLM integration</b>: multi-agent systems,
              retrieval pipelines and grounded assistants. A DevOps internship taught me to ship them too, with Docker,
              CI/CD and the networking that keeps them up.
            </p>
          </div>
          <dl data-reveal style={{ ["--d" as string]: "120ms" }} className="border-t border-line">
            {facts.map(([k, v]) => (
              <div key={k} className="row-hover grid gap-1 border-b border-line py-4 sm:grid-cols-[110px_1fr] sm:gap-4">
                <dt className="font-semibold">{k}</dt>
                <dd className="text-muted">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
