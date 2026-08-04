import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { AmbientBackground } from "@/components/layout/ambient-background";
import { Ambient3DBackground } from "@/components/layout/ambient-3d-background";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { TechStack } from "@/components/sections/tech-stack";
import { Resume } from "@/components/sections/resume";
import { Services } from "@/components/sections/services";
import { Contact } from "@/components/sections/contact";
import { ChatWidget } from "@/components/ui/chat-widget";

export default function Home() {
  return (
    <>
      <Ambient3DBackground />
      <AmbientBackground />
      <SmoothScroll />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <TechStack />
        <Resume />
        <Services />
        <Contact />
      </main>
      <Footer />
      <ChatWidget />
    </>
  );
}
