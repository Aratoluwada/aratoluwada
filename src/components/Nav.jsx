import { useEffect, useState } from "react";
import { useActiveSection } from "../hooks.js";

const links = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "journey", label: "Journey" },
];
const ids = [...links.map((l) => l.id), "contact"];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="nav-shell">
      <nav className="nav" aria-label="Main">
        <a className="nav-brand" href="#top" onClick={close} aria-label="Aratoluwada Toluwade, back to top">
          <span className="nav-mark" aria-hidden="true">AT</span>
          <span className="nav-name">Aratoluwada</span>
        </a>

        <ul id="nav-links" className={`nav-links${open ? " is-open" : ""}`}>
          {links.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} onClick={close} aria-current={active === l.id ? "true" : undefined}>
                {l.label}
              </a>
            </li>
          ))}
          <li className="nav-cta-item">
            <a className="btn btn-primary nav-cta" href="#contact" onClick={close}>
              Contact
            </a>
          </li>
        </ul>

        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>
    </header>
  );
}
