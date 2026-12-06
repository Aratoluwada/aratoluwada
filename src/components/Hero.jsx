import { site } from "../data/site.js";
import TechIcon from "./TechIcon.jsx";
import { useLocalTime } from "../hooks.js";

const Letters = ({ word, start }) =>
  word.split("").map((c, i) => (
    <span className="ch" style={{ "--i": start + i }} key={i}>
      {c}
    </span>
  ));

export default function Hero() {
  const time = useLocalTime(site.timeZone);
  return (
    <section id="top" className="hero dots" aria-labelledby="hero-name">
      <div className="hero-shapes" aria-hidden="true">
        <span className="hero-ghost display">Build</span>
        <span className="shape s-square" />
        <span className="shape s-circle" />
        <span className="shape s-frame" />
        <span className="shape s-dot s-dot-a" />
        <span className="shape s-dot s-dot-b" />
      </div>

      <div className="wrap hero-inner">
        <p className="tag mono">
          <span className="pulse" aria-hidden="true" />
          Frontend developer / Creative web builder
        </p>

        <h1 id="hero-name" className="hero-name display" aria-label="Aratoluwada Toluwade">
          <span className="line l1" aria-hidden="true">
            <Letters word="ARATOLUWADA" start={0} />
          </span>
          <span className="line l2 outline" aria-hidden="true">
            <Letters word="TOLUWADE" start={11} />
          </span>
        </h1>

        <div className="hero-intro">
          <p>I design and build thoughtful, interactive digital experiences for the web.</p>
          <ul className="hero-tech" aria-label="Main technologies">
            {[["React", "react"], ["JavaScript", "js"], ["HTML", "html"], ["CSS", "css"]].map(([t, id]) => (
              <li className="mono" key={t}><TechIcon id={id} />{t}</li>
            ))}
          </ul>
        </div>

        <div className="hero-actions">
          <a className="btn btn-primary" href="#work">Explore my work</a>
          <a className="btn" href="#contact">Get in touch</a>
        </div>
        <p className="hero-status mono">
          {site.city}, Nigeria{time ? ` · ${time} local time` : ""}
        </p>
      </div>
    </section>
  );
}
