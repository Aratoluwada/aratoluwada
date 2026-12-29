import { site } from "../data/site.js";
import { FaDownload } from "react-icons/fa6";
import { useLocalTime } from "../hooks.js";

// filled grid squares: columns from the centre line, rows from the top
const cells = [[-8, 3], [-7, 6], [7, 2], [6, 5]];

const Letters = ({ word, start }) =>
  word.split("").map((c, i) => (
    <span className="ch" style={{ "--i": start + i }} key={i}>
      {c}
    </span>
  ));

export default function Hero() {
  const time = useLocalTime(site.timeZone);
  return (
    <section id="top" className="hero" aria-labelledby="hero-name">
      <div className="hero-grid" aria-hidden="true">
        {cells.map(([x, y]) => (
          <i key={`${x},${y}`} style={{ "--x": x, "--y": y }} />
        ))}
      </div>

      <div className="wrap hero-inner">
        <h1 id="hero-name" className="hero-name display" aria-label="Aratoluwada Toluwade">
          <span className="line l1" aria-hidden="true">
            <Letters word="ARATOLUWADA" start={0} />
          </span>
          <span className="line l2" aria-hidden="true">
            <Letters word="TOLUWADE" start={11} />
          </span>
        </h1>

        <p className="hero-intro">I design and build thoughtful, interactive digital experiences for the web.</p>

        <div className="hero-actions">
          <a className="btn btn-primary" href="#work">Explore my work</a>
          <a className="btn" href="/Aratoluwada-Toluwade-CV.pdf" download>
            <FaDownload aria-hidden="true" /> Download CV
          </a>
        </div>
        <p className="hero-status mono">
          Nigeria{time ? ` · ${time} local time` : ""}
        </p>
      </div>
    </section>
  );
}
