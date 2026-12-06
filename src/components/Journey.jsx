import { journey } from "../data/journey.js";
import Reveal from "./Reveal.jsx";

export default function Journey() {
  return (
    <section id="journey" className="section" aria-labelledby="journey-title">
      <div className="wrap section-grid">
        <p className="label section-label">04 / Journey</p>

        <div className="section-body">
          <div className="section-head">
            <h2 id="journey-title">How I got here</h2>
          </div>

          <ol className="timeline">
            {journey.map((j) => (
              <Reveal as="li" className="timeline-item" key={j.title}>
                <p className="timeline-when">{j.when}</p>
                <div>
                  <h3>{j.title}</h3>
                  <p>{j.body}</p>
                  {j.link && (
                    <a
                      className="text-link"
                      href={j.link.href}
                      {...(j.link.href.startsWith("/") ? {} : { target: "_blank", rel: "noreferrer noopener" })}
                    >
                      {j.link.label}
                      <span aria-hidden="true"> ↗</span>
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
