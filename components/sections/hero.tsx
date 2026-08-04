"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { profile } from "@/lib/data";

const ThreeScene = dynamic(
  () => import("@/components/sections/three-scene").then((m) => m.ThreeScene),
  { ssr: false }
);

const TERMINAL_LINES = [
  { text: "$ whoami", cls: "text-accent" },
  { text: "tayyab-ahmed-janjua", cls: "" },
  { text: "$ cat role.txt", cls: "text-accent" },
  { text: "Software Engineering · Agentic AI · DevOps", cls: "" },
  { text: "$ ls skills/", cls: "text-accent" },
  { text: "python  fastapi  docker  langgraph  pinecone  react", cls: "text-muted" },
  { text: "$ ./deploy.sh --env=production", cls: "text-accent" },
  { text: "✓ containers orchestrated", cls: "text-muted" },
  { text: "✓ pipeline passed", cls: "text-muted" },
  { text: "✓ agents online", cls: "text-muted" },
];

function TerminalCard() {
  const [lines, setLines] = useState<string[]>([]);
  const [current, setCurrent] = useState("");
  const idx = useRef(0);
  const char = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const line = TERMINAL_LINES[idx.current];
      if (!line) {
        clearInterval(interval);
        return;
      }
      if (char.current <= line.text.length) {
        setCurrent(line.text.slice(0, char.current));
        char.current++;
      } else {
        setLines((prev) => [...prev, line.text]);
        setCurrent("");
        idx.current++;
        char.current = 0;
      }
    }, 22);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glow-border rounded-xl overflow-hidden">
      <div className="relative rounded-xl glass-panel overflow-hidden shadow-[0_30px_80px_-30px_rgba(217,130,90,0.25)]">
        <div className="flex items-center gap-2 px-4 py-3 border-b border-line bg-surface-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="relative p-5 font-mono text-[13px] min-h-[220px] text-[#9fe6b0] overflow-hidden">
          <div className="pointer-events-none absolute inset-x-0 h-16 bg-gradient-to-b from-accent/15 via-accent/5 to-transparent animate-[scan_4s_ease-in-out_infinite]" />
          {lines.map((l, i) => {
            const meta = TERMINAL_LINES[i];
            return (
              <div key={i} className={meta.cls}>
                {l}
              </div>
            );
          })}
          <div className={TERMINAL_LINES[lines.length]?.cls}>
            {current}
            <span className="inline-block w-[7px] h-[15px] bg-accent align-middle animate-blink ml-0.5" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-16 relative z-10">
      <div className="max-w-[1120px] mx-auto px-7 grid grid-cols-1 md:grid-cols-[1.15fr_0.85fr] gap-14 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 font-mono text-[13px] text-accent-2 border border-line bg-surface rounded-full px-3 py-1.5 mb-7"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#5be59a] shadow-[0_0_8px_#5be59a]" />
            Open to work &amp; collaborations
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-head font-semibold tracking-tight text-[clamp(38px,6vw,64px)] leading-[1.05] mb-4"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="font-mono text-lg sm:text-xl text-muted mb-6"
          >
            Building{" "}
            <span className="bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-transparent font-medium">
              agentic AI systems
            </span>{" "}
            &amp; the infra that ships them.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted text-lg max-w-lg mb-9"
          >
            A Software Engineering student in Islamabad who works across the
            stack: multi-agent orchestration, RAG pipelines, and the DevOps pipelines that get it all
            into production.
          </motion.p>

          <div className="flex gap-3.5 flex-wrap mb-11">
            <Button href="#projects" variant="primary">
              View projects →
            </Button>
            <Button href="#contact" variant="ghost">
              Get in touch
            </Button>
          </div>

          <div className="flex gap-5 text-sm text-muted font-mono">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-text transition-colors">
              GitHub ↗
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-text transition-colors">
              LinkedIn ↗
            </a>
            <a
              href={`https://mail.google.com/mail/u/0/?to=${profile.email}&fs=1&tf=cm`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-text transition-colors"
            >
              Email ↗
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <div className="h-[320px] rounded-2xl overflow-hidden border border-line bg-surface">
            <ThreeScene />
          </div>
          <TerminalCard />
        </div>
      </div>
    </section>
  );
}
