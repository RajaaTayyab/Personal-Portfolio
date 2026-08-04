import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { profile } from "@/lib/data";
import { FloatingOrbs } from "@/components/ui/floating-orbs";

export function Contact() {
  return (
    <section id="contact" className="py-28 relative z-10 overflow-hidden">
      <FloatingOrbs variant="compact" />
      <div className="max-w-[1120px] mx-auto px-7">
        <Reveal>
          <div className="bg-gradient-to-br from-surface to-surface-2 border border-line rounded-[20px] px-8 py-16 md:py-20 text-center">
            <h2 className="font-head text-[clamp(28px,5vw,48px)] tracking-tight mb-4">
              Let&apos;s build something.
            </h2>
            <p className="text-muted mb-9">
              Open to freelance work, and interesting collaborations in AI &amp;
              infrastructure.
            </p>
            <div className="flex gap-3.5 flex-wrap justify-center">
              <Button
                href={`https://mail.google.com/mail/u/0/?to=${profile.email}&fs=1&tf=cm`}
                variant="primary"
                external
              >
                {profile.email}
              </Button>
              <Button href={profile.linkedin} variant="ghost" external>
                LinkedIn ↗
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
