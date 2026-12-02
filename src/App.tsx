import { useEffect } from "react";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Expertise } from "./components/Expertise";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Nav } from "./components/Nav";
import { Philosophy } from "./components/Philosophy";
import { ScrollProgress } from "./components/ScrollProgress";
import { Work } from "./components/Work";
import { useScrollReveal } from "./lib/hooks";

export default function App() {
  useScrollReveal();

  useEffect(() => {
    const id = window.location.hash.replace("#", "");
    if (!id) return;
    const target = document.getElementById(id);
    if (!target) return;
    const frame = window.requestAnimationFrame(() => target.scrollIntoView());
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <ScrollProgress />
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Expertise />
        <Work />
        <Philosophy />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
