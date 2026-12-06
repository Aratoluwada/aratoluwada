import { useEffect, useRef, useState } from "react";
import { site } from "../data/site.js";

export default function Contact() {
  const [copied, setCopied] = useState("idle");
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied("done");
    } catch {
      setCopied("failed");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied("idle"), 2400);
  };

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <p className="label">05 / Contact</p>

        <h2 id="contact-title">Have something to build? Let's talk.</h2>

        <p className="lead">
          I'm glad to hear about projects, collaborations and ideas, especially where software meets
          hardware.
        </p>

        <div className="contact-mail">
          <a className="mail-link" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <button type="button" className="btn btn-on-dark" onClick={copy}>
            {copied === "done" ? "Copied" : "Copy email"}
          </button>
          <span className="sr-only" role="status" aria-live="polite">
            {copied === "done" && "Email address copied."}
            {copied === "failed" && "Could not copy. Select the address and copy it by hand."}
          </span>
        </div>

        <ul className="contact-links">
          {site.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer noopener">
                <span>{s.label}</span>
                <span className="contact-handle">{s.handle}</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
          {site.resumeUrl && (
            <li>
              <a href={site.resumeUrl} target="_blank" rel="noreferrer noopener">
                <span>Resume</span>
                <span className="contact-handle">PDF</span>
              </a>
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}
