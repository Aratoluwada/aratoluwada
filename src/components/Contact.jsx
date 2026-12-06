import { useState } from "react";
import Reveal from "./Reveal.jsx";
import { site } from "../data/site.js";

export default function Contact() {
  const [copied, setCopied] = useState("");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied("Email copied");
    } catch {
      setCopied("Copy failed. Select the address instead.");
    }
    setTimeout(() => setCopied(""), 2500);
  };

  return (
    <section id="contact" className="contact on-dark" aria-labelledby="contact-title">
      <div className="wrap">
        <Reveal>
          <p className="mono sec-n">06 / Contact</p>
          <h2 id="contact-title" className="display contact-title">
            Let's build <span className="outline">something</span> interesting.
          </h2>
        </Reveal>

        <Reveal className="contact-row" style={{ "--d": ".1s" }}>
          <a className="btn btn-primary contact-mail" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <button className="btn" type="button" onClick={copy}>Copy email</button>
          <p className="mono contact-note" role="status" aria-live="polite">{copied}</p>
        </Reveal>

        <ul className="contact-links">
          {site.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer">
                <span className="display">{s.label}</span>
                <span className="mono">{s.handle} ↗<span className="sr-only"> (opens in a new tab)</span></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
