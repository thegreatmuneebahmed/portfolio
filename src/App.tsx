import { ArchitectureLab } from "./components/ArchitectureLab";
import { ContactHub } from "./components/ContactHub";
import { Credentials } from "./components/Credentials";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Nav } from "./components/Nav";
import { ProjectsGrid } from "./components/ProjectsGrid";

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-fg)]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[var(--color-emerald)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <ProjectsGrid />
        <ArchitectureLab />
        <Credentials />
        <ContactHub />
      </main>
      <Footer />
    </div>
  );
}
