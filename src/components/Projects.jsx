import { useState } from "react";
import { projects, projectTech } from "../data/projects.js";
import { techById } from "../data/stack.js";
import Img from "./Img.jsx";
import Reveal from "./Reveal.jsx";
import SignalPath from "./SignalPath.jsx";

const tabs = [
  { id: "all", label: "All" },
  { id: "software", label: "Software" },
  { id: "hardware", label: "Hardware" },
];

const countFor = (id) =>
  id === "all" ? projects.length : projects.filter((p) => p.categories.includes(id)).length;

function ProjectLinks({ project }) {
  if (project.links.length === 0) return null;
  return (
    <ul className="project-links">
      {project.links.map((l) => (
        <li key={l.href}>
          <a
            className="text-link"
            href={l.href}
            {...(l.internal ? {} : { target: "_blank", rel: "noreferrer noopener" })}
          >
            {l.label}
            {!l.internal && <span className="sr-only"> (opens in a new tab)</span>}
            <span aria-hidden="true"> ↗</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function ProjectRow({ project, number, flipped }) {
  const [shot, setShot] = useState(0);
  const [showFlow, setShowFlow] = useState(false);
  const media = project.media[shot];
  const tech = projectTech(project);
  const flowId = `flow-${project.id}`;

  return (
    <li id={`project-${project.id}`} className={`project${project.featured ? " is-featured" : ""}${flipped ? " is-flipped" : ""}`}>
      <Reveal className="project-inner">
        <div className="project-info">
          <p className="project-number">{number}</p>
          <h3>{project.title}</h3>
          <p className="project-kind">{project.kind}</p>

          <p className="status">
            <span className={`dot dot-${project.status.kind}`} aria-hidden="true" />
            {project.status.label}
            {project.progress ? <span className="mute"> · {project.progress}% built</span> : null}
          </p>

          <p className="project-summary">{project.summary}</p>

          {tech.length > 0 && (
            <ul className="chips" aria-label={`${project.title} technologies`}>
              {tech.map((t) => (
                <li key={t}>{techById[t].name}</li>
              ))}
            </ul>
          )}

          <ProjectLinks project={project} />

          {project.flow && project.media.length > 0 && (
            <button
              type="button"
              className="text-link"
              aria-expanded={showFlow}
              aria-controls={flowId}
              onClick={() => setShowFlow((v) => !v)}
            >
              {showFlow ? "Hide how it fits together" : "Show how it fits together"}
            </button>
          )}
        </div>

        <div className="project-media">
          {media ? (
            <figure>
              <Img key={media.src} src={media.src} alt={media.alt} w={media.w} h={media.h} fit={media.fit} />
              {project.media.length > 1 ? (
                <div className="shots" role="group" aria-label={`${project.title} images`}>
                  {project.media.map((m, i) => (
                    <button key={m.src} type="button" aria-pressed={i === shot} onClick={() => setShot(i)}>
                      {m.caption}
                    </button>
                  ))}
                </div>
              ) : (
                <figcaption className="shot-caption">{media.caption}</figcaption>
              )}
            </figure>
          ) : project.flow ? (
            <SignalPath flowId={project.flow} compact />
          ) : null}
        </div>

        {showFlow && project.flow && (
          <div className="project-flow" id={flowId}>
            <SignalPath flowId={project.flow} compact />
          </div>
        )}
      </Reveal>
    </li>
  );
}

export default function Projects({ filter, setFilter }) {
  const shown = filter === "all" ? projects : projects.filter((p) => p.categories.includes(filter));

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="wrap section-grid">
        <p className="label section-label">02 / Projects</p>

        <div className="section-body">
          <div className="section-head">
            <h2 id="projects-title">Things I have built</h2>
            <div className="segmented segmented-lg" role="group" aria-label="Filter projects">
              {tabs.map((t) => (
                <button key={t.id} type="button" aria-pressed={filter === t.id} onClick={() => setFilter(t.id)}>
                  {t.label} <span className="count">{countFor(t.id)}</span>
                </button>
              ))}
            </div>
          </div>

          <p className="sr-only" role="status" aria-live="polite">
            Showing {shown.length} {shown.length === 1 ? "project" : "projects"}.
          </p>

          <ol className="project-list">
            {shown.map((p, i) => (
              <ProjectRow
                key={p.id}
                project={p}
                number={String(projects.indexOf(p) + 1).padStart(2, "0")}
                flipped={i % 2 === 1}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
