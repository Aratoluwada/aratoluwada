import { useCallback, useEffect, useState } from "react";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Projects from "./components/Projects.jsx";
import StackMap from "./components/StackMap.jsx";
import Journey from "./components/Journey.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import { useReducedMotion } from "./hooks.js";

export default function App() {
  const [filter, setFilter] = useState("all");
  const reduced = useReducedMotion();

  // The page is rendered by script, so the browser cannot scroll to a #hash on its own.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  // Used by the hero diagram: show every project, then scroll to the one it describes.
  const jumpToProject = useCallback(
    (projectId) => {
      setFilter("all");
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          document
            .getElementById(`project-${projectId}`)
            ?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
        })
      );
    },
    [reduced]
  );

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero onJump={jumpToProject} />
        <About />
        <Projects filter={filter} setFilter={setFilter} />
        <StackMap />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
