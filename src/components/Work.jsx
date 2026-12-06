import { useEffect, useRef, useState } from "react";
import { FaArrowLeft, FaArrowRight, FaGithub } from "react-icons/fa6";
import TechIcon from "./TechIcon.jsx";
import Img from "./Img.jsx";
import Reveal from "./Reveal.jsx";
import { projects, projectTech } from "../data/projects.js";
import { techById } from "../data/stack.js";

// Frontend work leads. The hardware prototype is covered in "Beyond the browser".
const order = [["royalty"], ["safeclaim"], ["luxecloset"], ["siwes"], ["gridwatch"]];
const byId = Object.fromEntries(projects.map((p) => [p.id, p]));

function Shot({ project, ratio }) {
  const [i, setI] = useState(0);
  const m = project.media[i];
  const live = project.links[0];
  return (
    <div className="shot">
      <a
        className="shot-frame"
        href={live.href}
        data-cursor="View project"
        {...(live.internal ? {} : { target: "_blank", rel: "noopener noreferrer" })}
        aria-label={`${live.label}: ${project.title}${live.internal ? "" : " (opens in a new tab)"}`}
      >
        <Img key={m.src} src={m.src} alt={m.alt} w={m.w} h={m.h} ratio={ratio} fit={m.fit} />
      </a>
      {project.media.length > 1 && (
        <div className="shot-tabs" role="group" aria-label={`${project.title} screens`}>
          {project.media.map((x, k) => (
            <button key={x.src} type="button" aria-pressed={k === i} onClick={() => setI(k)} className="mono">
              {x.caption}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Info({ project, n }) {
  const tech = projectTech(project);
  return (
    <div className="info">
      <p className="info-top mono">
        <span className="info-n">{String(n).padStart(2, "0")}</span>
        <span className={`status status-${project.status.kind}`}>
          <i aria-hidden="true" />
          {project.status.label}
          {project.progress ? ` · ${project.progress}% built` : ""}
        </span>
      </p>
      <h3 className="info-title display">{project.title}</h3>
      <p className="info-kind mono">{project.kind}</p>
      <p className="info-sum">{project.summary}</p>
      <p className="info-role"><span className="mono">Role</span>{project.role}</p>
      {tech.length > 0 && (
        <ul className="info-tech" aria-label="Technologies">
          {tech.map((t) => (
            <li className="chip" key={t}><TechIcon id={t} label={techById[t].name} />{techById[t].name}</li>
          ))}
        </ul>
      )}
      <div className="info-links">
        {project.links.map((l, k) => (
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
        {order.map(([id], idx) => {
          const p = byId[id];
          return (
            <li className="proj" key={id} id={`project-${id}`}>
              <Shot project={p} ratio="16 / 9" />
              <Info project={p} n={idx + 1} />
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
