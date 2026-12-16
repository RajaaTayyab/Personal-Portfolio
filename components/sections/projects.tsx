import { projects } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { FlowDiagram } from "@/components/ui/flow-diagram";
import { ProjectPreview } from "@/components/ui/project-preview";

const [featured, ...rest] = projects;

export function Projects() {
  return (
    <section id="work" className="border-t border-line py-24 lg:py-32">
      <div className="mx-auto max-w-wrap px-6">
        <SectionHeading title="Selected work" sub="Agent systems, retrieval pipelines, analytics and full stack products, each with public code." />

        <article data-reveal className="lift grid items-center gap-10 rounded-2xl border border-line bg-surface p-6 sm:p-10 lg:grid-cols-2 lg:gap-16">
          <FlowDiagram flow={featured.flow} />
          <div>
            <p className="text-meta text-muted">Featured · {featured.date} · Live</p>
            <h3 className="mt-3 text-title font-bold">{featured.title}</h3>
            <dl className="mt-6 grid gap-4">
              {[
                ["Problem", "Planning a trip in Pakistan means checking routes, prices and weather across many sources, mostly in one language."],
                ["What I built", "A FastAPI service where four specialist agents (tool use, ReAct, prompt chaining, reflection) run in parallel with asyncio, grounded in live Google Search data."],
                ["Result", "A live concierge that returns a full plan in English or Urdu, with a right-to-left layout."],
              ].map(([k, v]) => (
                <div key={k} className="grid gap-1 sm:grid-cols-[120px_1fr] sm:gap-4">
                  <dt className="font-semibold">{k}</dt>
                  <dd className="text-muted">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-meta text-muted">{featured.stack.join(" · ")}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              {featured.liveUrl && <a href={featured.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Open live demo <span className="arrow" aria-hidden>↗</span></a>}
              <a href={featured.codeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Read the code</a>
            </div>
          </div>
        </article>

        <ProjectPreview diagrams={rest.map((p) => <FlowDiagram key={p.title} flow={p.flow} />)}>
        <ul className="mt-16">
          {rest.map((p, i) => (
            <li key={p.title} data-reveal style={{ ["--d" as string]: `${(i % 3) * 70}ms` }} className="row-hover group grid gap-4 border-t border-line py-9 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.6fr)_auto] lg:gap-12">
              <div>
                <h3 data-preview={i} className="preview-trigger inline cursor-default text-sub font-semibold transition-colors duration-200 hover:text-accent">{p.title}</h3>
                <p className="mt-2 text-meta text-muted">{p.tag} · {p.date}</p>
              </div>
              <div>
                <p className="max-w-[64ch] text-muted">{p.description}</p>
                <p className="mt-3 text-meta text-muted">{p.stack.join(" · ")}</p>
              </div>
              <div className="flex gap-5 lg:flex-col lg:items-end lg:gap-2">
                {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-[44px] items-center font-semibold text-accent">Live demo ↗</a>}
                <a href={p.codeUrl} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-[44px] items-center font-semibold">Code ↗</a>
              </div>
            </li>
          ))}
        </ul>
        </ProjectPreview>
      </div>
    </section>
  );
}
