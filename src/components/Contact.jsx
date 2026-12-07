import { useState } from "react";
import { FaGithub, FaLinkedin, FaXTwitter, FaInstagram, FaTiktok, FaEnvelope, FaCopy } from "react-icons/fa6";
import Reveal from "./Reveal.jsx";
import { site } from "../data/site.js";

const icons = { GitHub: FaGithub, LinkedIn: FaLinkedin, X: FaXTwitter, Instagram: FaInstagram, TikTok: FaTiktok };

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
            <FaEnvelope aria-hidden="true" />
            {site.email}
          </a>
          <button className="btn" type="button" onClick={copy} aria-label="Copy email address"><FaCopy aria-hidden="true" /> Copy</button>
          <p className="mono contact-note" role="status" aria-live="polite">{copied}</p>
        </Reveal>

        <ul className="contact-links">
          {site.socials.map((s) => {
          const Icon = icons[s.label];
          return (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (opens in a new tab)`}>
                {Icon && <Icon className="social-icon" aria-hidden="true" />}
                <span className="mono">{s.handle} ↗</span>
              </a>
            </li>
          );
        })}
        </ul>
      </div>
    </section>
  );
}
