import { useEffect } from "react";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import Work from "./components/Work.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Beyond from "./components/Beyond.jsx";
import CursorLabel from "./components/CursorLabel.jsx";
import Journey from "./components/Journey.jsx";
import Contact from "./components/Contact.jsx";
import ToTop from "./components/ToTop.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  // The page is rendered by script, so the browser cannot scroll to a #hash on its own.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <Marquee kind="tools" />
        <Work />
        <About />
        <Skills />
        <Marquee tone="light" />
        <Journey />
        <Beyond />
        <Contact />
      </main>
      <Footer />
      <ToTop />
      <CursorLabel />
    </>
  );
}
