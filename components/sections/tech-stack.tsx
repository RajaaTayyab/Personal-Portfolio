import { stack } from "@/lib/data";
import { toolIcons } from "@/lib/brand-colors";
import { SectionHeading } from "@/components/ui/section-heading";

const groups: Record<string, string[]> = {
  Frontend: ["React", "Next.js", "TypeScript"],
  ...stack,
};

function Row({ items, reverse = false, speed }: { items: string[]; reverse?: boolean; speed: number }) {
  return (
    <div className="marquee" style={{ ["--speed" as string]: `${speed}s` }}>
      {[0, 1].map((copy) => (
        <ul key={copy} aria-hidden={copy === 1} className={`marquee-track ${reverse ? "reverse" : ""}`}>
          {items.map((t) => (
            <li key={t} className="marquee-item" style={{ ["--c" as string]: `#${toolIcons[t]?.hex ?? "0b6e66"}` }}>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden className="marquee-icon">
                {toolIcons[t] ? <path d={toolIcons[t]!.path} /> : <circle cx="12" cy="12" r="7" />}
              </svg>
              {t}
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export function TechStack() {
  const all = Object.values(groups).flat().filter((t) => t in toolIcons);
  const half = Math.ceil(all.length / 2);
  return (
    <section id="stack" className="overflow-hidden border-t border-line py-24 lg:py-32">
      <div className="mx-auto max-w-wrap px-6">
        <SectionHeading title="Tools I use" sub="Everything I build with, then grouped by where it sits in a product. Hover the strip to pause it." />
      </div>

      <div className="grid gap-4" data-reveal>
        <Row items={all.slice(0, half)} speed={45} />
        <Row items={all.slice(half)} reverse speed={50} />
      </div>

      <div className="mx-auto mt-16 max-w-wrap px-6">
        <dl className="grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(groups).map(([k, items], i) => (
            <div key={k} data-reveal style={{ ["--d" as string]: `${i * 70}ms` }} className="group border-t border-line py-6">
              <dt className="font-semibold transition-colors duration-200 group-hover:text-accent">{k}</dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {items.map((t) => <span key={t} className="chip chip-solid">{t}</span>)}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
