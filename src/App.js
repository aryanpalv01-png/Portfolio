import { useState, useEffect } from "https://esm.sh/react@18.3.1";
import { html } from "./lib/reactHtml.js";
import { useSmoothScroll } from "./hooks/usePortfolioHooks.js";
import { PageLoader } from "./components/PageLoader.js";
import { ScrollProgress } from "./components/ScrollProgress.js";
import { Navbar } from "./components/Navbar.js";
import { Hero } from "./components/Hero.js";
import { AboutMe } from "./components/AboutMe.js";
import { ProjectsSection } from "./components/ProjectsSection.js";
import { TechStackSection } from "./components/TechStackSection.js";
import { ContactFooter } from "./components/ContactFooter.js";
import { ProjectModal } from "./components/ProjectModal.js";
import { CommandPalette } from "./components/CommandPalette.js";
import { AnimatedBackground } from "./components/AnimatedBackground.js";

export function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  useSmoothScroll();

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setPaletteOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return html`
    <${PageLoader} />
    <${ScrollProgress} />
    <${AnimatedBackground} />

    <${Navbar} onOpenPalette=${() => setPaletteOpen(true)} />

    <main id="top">
      <${Hero} />
      <${AboutMe} />
      <${ProjectsSection} onSelectProject=${setSelectedProject} />
      <${TechStackSection} />
      <${ContactFooter} />
    </main>

    <${ProjectModal}
      projectId=${selectedProject}
      onClose=${() => setSelectedProject(null)}
    />

    <${CommandPalette}
      open=${paletteOpen}
      onClose=${() => setPaletteOpen(false)}
      onSelectProject=${setSelectedProject}
    />
  `;
}
