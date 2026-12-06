import { site, sections } from "../data/site.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-name">{site.name}</p>
          <p className="mute">Built in {site.city}, Nigeria, with React and Vite.</p>
        </div>

        <nav aria-label="Footer">
          <ul className="footer-links">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="footer-links">
          {site.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer noopener">
                {s.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="wrap footer-base">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <ul className="footer-links">
          <li>
            <a href="/privacy.html">Privacy</a>
          </li>
          <li>
            <a href="/terms.html">Terms</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
