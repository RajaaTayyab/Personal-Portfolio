import { stack } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";

const groups: Record<string, string[]> = {
  Frontend: ["React", "Next.js", "TypeScript", "PWA"],
  ...stack,
};

export function TechStack() {
  return (
    <section id="stack" className="border-t border-line py-24 lg:py-32">
      <div className="mx-auto max-w-wrap px-6">
        <SectionHeading title="Tools I use" sub="Grouped by where they sit in a product." />
        <dl className="grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(groups).map(([k, items]) => (
            <div key={k} className="border-t border-line py-6">
              <dt className="font-semibold">{k}</dt>
              <dd className="mt-3 text-muted">{items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
