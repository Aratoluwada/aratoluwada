import { useEffect, useState } from "react";
import { FaGithub, FaLinkedin, FaXTwitter, FaBars, FaXmark, FaGamepad } from "react-icons/fa6";
import { site } from "../data/site.js";
import { useActiveSection } from "../hooks.js";

const links = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
];
const socialIcons = { GitHub: FaGithub, LinkedIn: FaLinkedin, X: FaXTwitter };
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
        <ul className="nav-social">
          {site.socials.slice(0, 3).map((x) => {
            const Icon = socialIcons[x.label];
            return (
              <li key={x.label}>
                <a href={x.href} target="_blank" rel="noopener noreferrer" aria-label={`${x.label} (opens in a new tab)`} title={x.label}>
                  <Icon aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>

        <a className="nav-play" href="/games/">
          <FaGamepad aria-hidden="true" /> <span>Play<span className="nav-play-more"> a game</span></span>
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
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <FaXmark aria-hidden="true" /> : <FaBars aria-hidden="true" />}
        </button>
      </nav>
    </header>
  );
}
