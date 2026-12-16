import { SectionHeading } from "@/components/ui/section-heading";

const services = [
  ["Full stack web apps", "React and TypeScript front ends on a Python or Node API, with auth, billing and an admin view."],
  ["Multi-agent AI apps", "Agents with tool use, ReAct, prompt chaining and reflection, wired into real APIs and data."],
  ["Retrieval and grounded Q&A", "Ingestion, chunking and vector search over your own documents, served as an API."],
  ["Deployment and automation", "Docker and Compose environments, CI/CD with GitHub Actions or Jenkins, and n8n workflows."],
];

export function Services() {
  return (
    <section id="services" className="border-t border-line py-24 lg:py-32">
      <div className="mx-auto max-w-wrap px-6">
        <SectionHeading title="Freelance builds" sub="Taking on paid projects alongside my role at Rplced." />
        <ul className="grid gap-x-12 md:grid-cols-2">
          {services.map(([t, d], i) => (
            <li key={t} data-reveal style={{ ["--d" as string]: `${i * 80}ms` }} className="row-hover group border-t border-line py-7">
              <h3 className="text-sub font-semibold transition-colors duration-200 group-hover:text-accent">{t}</h3>
              <p className="mt-3 max-w-[52ch] text-muted">{d}</p>
            </li>
          ))}
        </ul>
        <a href="#contact" className="btn btn-primary mt-10">Tell me what you&apos;re building <span className="arrow" aria-hidden>→</span></a>
      </div>
    </section>
  );
}
