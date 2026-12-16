import dynamic from "next/dynamic";
import { profile } from "@/lib/data";

const Globe = dynamic(() => import("@/components/atlas/globe").then((m) => m.Globe), { ssr: false });

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-[72px]">
      <div className="mx-auto grid max-w-wrap items-center px-6 lg:min-h-[calc(100svh-72px)] lg:grid-cols-[1.15fr_1fr]">
        <div className="order-2 pb-20 lg:order-1 lg:py-20">
          <p className="enter text-sub font-semibold">{profile.name}</p>
          <h1 className="enter mt-5 max-w-[17ch] text-display font-bold" style={{ animationDelay: "60ms" }}>
            Full stack engineer who ships <span className="text-accent">AI products</span>, from interface to infrastructure.
          </h1>
          <p className="enter mt-7 max-w-[60ch] text-lead text-muted" style={{ animationDelay: "120ms" }}>
            Full Stack Engineer at <b className="font-semibold text-text">Rplced</b>. I build React and TypeScript front ends,
            Python and Node back ends, multi-agent LLM systems, and the Docker and CI/CD pipelines that deploy them.
          </p>
          <div className="enter mt-9 flex flex-wrap gap-3" style={{ animationDelay: "180ms" }}>
            <a href="#work" className="btn btn-primary">See the work <span className="arrow" aria-hidden>→</span></a>
            <a href="/resume.pdf" download className="btn btn-ghost">Download résumé (PDF)</a>
          </div>
          <p className="enter mt-8 text-meta text-muted" style={{ animationDelay: "240ms" }}>
            Open to full stack, AI and DevOps roles, and paid freelance builds. Based in Islamabad ·{" "}
            <a className="link text-text" href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
        </div>
        <div className="order-1 h-[340px] sm:h-[420px] lg:order-2 lg:h-[620px]">
          <Globe />
        </div>
      </div>
    </section>
  );
}
