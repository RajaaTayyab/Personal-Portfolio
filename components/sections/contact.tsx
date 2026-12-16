import { profile } from "@/lib/data";

export function Contact() {
  return (
    <section id="contact" className="border-t border-line py-24 lg:py-36">
      <div className="mx-auto max-w-wrap px-6">
        <h2 className="max-w-[16ch] text-display font-bold">Hiring, or need something built?</h2>
        <p className="mt-6 max-w-[56ch] text-lead text-muted">
          Email is fastest. I reply to every message about roles and paid projects.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className="btn btn-primary">{profile.email}</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">LinkedIn ↗</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">GitHub ↗</a>
        </div>
      </div>
    </section>
  );
}
