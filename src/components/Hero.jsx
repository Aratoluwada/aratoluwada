import { site } from "../data/site.js";
import { useLocalTime } from "../hooks.js";
import SignalPath from "./SignalPath.jsx";

export default function Hero({ onJump }) {
  const time = useLocalTime(site.timeZone);

  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="label">
            Mechatronics Engineering student <span aria-hidden="true">/</span> Frontend developer
          </p>

          <h1 id="hero-title">
            I build interfaces and <em>the machines behind them.</em>
          </h1>

          <p className="lead">
            I'm Aratoluwada Toluwade, a Mechatronics Engineering student at FUNAAB and a frontend
            developer. I write React for the screen and C++ for the ESP32 behind it.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              Explore my work
            </a>
            <a className="btn" href="#contact">
              Contact me
            </a>
            {site.resumeUrl && (
              <a className="btn btn-quiet" href={site.resumeUrl} target="_blank" rel="noreferrer noopener">
                Resume
              </a>
            )}
          </div>

          <dl className="hero-meta">
            <div>
              <dt>Location</dt>
              <dd>
                {site.location}
                {time && <span className="mute"> · {time} local time</span>}
              </dd>
            </div>
            <div>
              <dt>Studying</dt>
              <dd>Mechatronics, FUNAAB</dd>
            </div>
            <div>
              <dt>Working in</dt>
              <dd>React, JavaScript, C++</dd>
            </div>
          </dl>
        </div>

        <div className="hero-visual">
          <SignalPath autoStart onJump={onJump} />
        </div>
      </div>
    </section>
  );
}
