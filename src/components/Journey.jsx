import Reveal from "./Reveal.jsx";
import { journey } from "../data/journey.js";

export default function Journey() {
  return (
    <section id="journey" className="journey dots" aria-labelledby="journey-title">
      <div className="wrap">
        <Reveal className="sec-head">
          <p className="mono sec-n">04 / Journey</p>
          <h2 id="journey-title" className="display sec-title">
            How I <span className="outline">got here</span>
          </h2>
        </Reveal>

        <ol className="tl">
          {journey.map((j, i) => (
            <Reveal as="li" className="tl-item" key={j.title} style={{ "--d": `${(i % 3) * 0.06}s` }}>
              <p className="tl-when mono">{j.when}</p>
              <div className="tl-card">
                <h3 className="tl-title display">{j.title}</h3>
                <p>{j.body}</p>
                {j.link && (
                  <a
                    className="tl-link"
                    href={j.link.href}
                    {...(j.link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {j.link.label} ↗
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
