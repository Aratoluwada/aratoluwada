import { useEffect, useState } from "react";
import { site, sections } from "../data/site.js";
import { useActiveSection, useScrolled } from "../hooks.js";

const ids = sections.map((s) => s.id);

export default function Nav() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled();
  const active = useActiveSection(ids);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("menu-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`nav${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <div className="wrap nav-inner">
        <a className="wordmark" href="#top" onClick={close} aria-label={`${site.name}, home`}>
          Aratoluwada <em>Toluwade</em>
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav id="site-menu" className="nav-links" aria-label="Primary">
          <ul>
            <li>
              <a href="#top" onClick={close} aria-current={active === "" ? "location" : undefined}>
                Home
              </a>
            </li>
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={close}
                  aria-current={active === s.id ? "location" : undefined}
                >
                  {s.label}
                </a>
              </li>
            ))}
            {site.resumeUrl && (
              <li>
                <a href={site.resumeUrl} target="_blank" rel="noreferrer noopener">
                  Resume
                </a>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}
