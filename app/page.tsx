import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { About } from "@/components/sections/about";
import { TechStack } from "@/components/sections/tech-stack";
import { Resume } from "@/components/sections/resume";
import { Services } from "@/components/sections/services";
import { Contact } from "@/components/sections/contact";
import { RevealRoot } from "@/components/ui/reveal-root";
import { ChatWidget } from "@/components/ui/chat-widget";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Experience />
        <About />
        <Projects />
        <TechStack />
        <Services />
        <Resume />
        <Contact />
      </main>
      <Footer />
      <ChatWidget />
      <RevealRoot />
    </>
  );
}
