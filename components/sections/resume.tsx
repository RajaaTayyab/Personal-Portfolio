import { certifications, education } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";

export function Resume() {
  return (
    <section id="credentials" className="border-t border-line py-24 lg:py-32">
      <div className="mx-auto max-w-wrap px-6">
        <SectionHeading title="Education and certificates" sub="The formal record. The PDF has the same facts on one page." />
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <h3 className="text-sub font-semibold">Education</h3>
            <ul className="mt-6">
              {education.map((e) => (
                <li key={e.degree} className="border-t border-line py-5">
                  <p className="font-semibold">{e.degree}</p>
                  <p className="mt-1 text-meta text-muted">{e.school} · {e.period}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sub font-semibold">Certificates</h3>
            <ul className="mt-6">
              {certifications.map((c) => (
                <li key={c.name} className="border-t border-line">
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="group block py-5">
                    <span className="link font-semibold">{c.name} ↗</span>
                    <span className="mt-1 block text-meta text-muted">{c.issuer}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <a href="/resume.pdf" download className="btn btn-ghost mt-10">Download résumé (PDF)</a>
      </div>
    </section>
  );
}
