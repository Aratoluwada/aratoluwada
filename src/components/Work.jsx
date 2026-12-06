import { useEffect, useRef, useState } from "react";
import { FaArrowLeft, FaArrowRight, FaGithub, FaImages } from "react-icons/fa6";
import TechIcon from "./TechIcon.jsx";
import Img from "./Img.jsx";
import Reveal from "./Reveal.jsx";
import { projects, projectTech } from "../data/projects.js";
import { techById } from "../data/stack.js";

// Frontend work leads. The hardware prototype is covered in "Beyond the browser".
const order = [["vio"], ["mev"], ["royalty"], ["chci"], ["tagstudio"], ["safeclaim"], ["siwes"], ["luxecloset"]];
const byId = Object.fromEntries(projects.map((p) => [p.id, p]));

function Card({ project }) {
  const [i, setI] = useState(0);
  const m = project.media[i];
  const links = project.links.filter((l) => !l.href.includes("github.com"));
  const live = links[0];
  const tech = project.stack;
  return (
    <div className="shot">
      {(() => {
        const body = project.phones ? (
          <div className="phones" aria-label={`${project.title} on a phone`}>
            {project.phones.map((x) => (
              <Img key={x.src} src={x.src} alt={x.alt} w={x.w} h={x.h} ratio={`${x.w} / ${x.h}`} fit="top" />
            ))}
          </div>
        ) : m ? (
          <Img key={m.src} src={m.src} alt={m.alt} w={m.w} h={m.h} ratio="4 / 3" fit={m.fit} />
        ) : (
          <div className="ph" role="img" aria-label={`Screenshot of ${project.title} coming soon`}>
            <div className="ph-bar" aria-hidden="true"><i /><i /><i /><span className="mono">{project.placeholder}</span></div>
            <p className="ph-note mono">Screenshot coming soon</p>
          </div>
        );
        return live ? (
          <a
            className="shot-frame"
            href={live.href}
            data-cursor="View project"
            {...(live.internal ? {} : { target: "_blank", rel: "noopener noreferrer" })}
            aria-label={`${live.label}: ${project.title}${live.internal ? "" : " (opens in a new tab)"}`}
          >
            {body}
          </a>
        ) : (
          <div className="shot-frame">{body}</div>
        );
      })()}

      {project.media.length > 1 && (
        <button
          type="button"
          className="shot-more"
          onClick={() => setI((i + 1) % project.media.length)}
          aria-label={`Show next screenshot of ${project.title}, ${i + 1} of ${project.media.length}`}
        >
          <FaImages aria-hidden="true" />
          <span className="mono" aria-hidden="true">{i + 1}/{project.media.length}</span>
        </button>
      )}

      <div className="veil">
        <h3 className="veil-title display">{project.title}</h3>
        <p className="veil-sum">{project.summary}</p>
        <div className="veil-foot">
          {tech.length > 0 && (
            <ul className="veil-tech" aria-label="Technologies">
              {tech.map((t) => (
                <li key={t} title={techById[t].name}>
                  <TechIcon id={t} label={techById[t].name} />
                  <span className="sr-only">{techById[t].name}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="veil-links">
            {links.map((l, k) => (
              <a
                key={l.href}
                className={`btn${k === 0 ? " btn-primary" : ""}`}
                href={l.href}
                {...(l.internal ? {} : { target: "_blank", rel: "noopener noreferrer" })}
              >
                {l.href.includes("github.com") && <FaGithub aria-hidden="true" />}
                {l.label}
                {!l.internal && <span className="sr-only"> (opens in a new tab)</span>}
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Work() {
  const rail = useRef(null);
  const [pos, setPos] = useState({ i: 0, start: true, end: false, pct: 0 });

  const update = () => {
    const el = rail.current;
    if (!el) return;
    const card = el.querySelector(".proj");
    const step = card ? card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || 0) : 1;
    const max = el.scrollWidth - el.clientWidth;
    setPos({
      i: Math.min(order.length - 1, Math.round(el.scrollLeft / step)),
      start: el.scrollLeft < 4,
      end: el.scrollLeft > max - 4,
      pct: max > 0 ? (el.scrollLeft / max) * 100 : 0,
    });
  };

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const go = (dir) => {
    const el = rail.current;
    const card = el.querySelector(".proj");
    const step = card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || 0);
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section id="work" className="work" aria-labelledby="work-title">
      <div className="wrap">
        <Reveal className="sec-head work-head">
          <div>
            <p className="mono sec-n">01 / Selected work</p>
            <h2 id="work-title" className="display sec-title">
              Things I've <span className="outline">built</span>
              <span className="hl">.</span>
            </h2>
          </div>
          <div className="rail-ctrl">
            <p className="mono rail-count" aria-live="polite">
              {String(pos.i + 1).padStart(2, "0")} / {String(order.length).padStart(2, "0")}
            </p>
            <button type="button" className="btn rail-btn" onClick={() => go(-1)} disabled={pos.start} aria-label="Previous project">
              <FaArrowLeft aria-hidden="true" />
            </button>
            <button type="button" className="btn btn-primary rail-btn" onClick={() => go(1)} disabled={pos.end} aria-label="Next project">
              <FaArrowRight aria-hidden="true" />
            </button>
          </div>
        </Reveal>
      </div>

      <ul className="rail" ref={rail} onScroll={update} tabIndex={0} aria-label="Projects, scroll sideways">
        {order.map(([id]) => {
          const p = byId[id];
          return (
            <li className="proj" key={id} id={`project-${id}`}>
              <Card project={p} />
            </li>
          );
        })}
      </ul>

      <div className="wrap">
        <div className="rail-bar" aria-hidden="true"><i style={{ width: `${Math.max(12, pos.pct)}%` }} /></div>
        <p className="rail-hint mono">Swipe or use the arrows to see more →</p>
      </div>
    </section>
  );
}
