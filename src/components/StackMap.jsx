import { useMemo, useState } from "react";
import { stackGroups, techById } from "../data/stack.js";
import { mapProjects, projectTech } from "../data/projects.js";
import TechLogo from "./TechLogo.jsx";
import Reveal from "./Reveal.jsx";

const list = (names) =>
  names.length <= 1 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;

/**
 * Pick a tool to see which projects use it, or pick a project to see its tools.
 * Everything is derived from the project data, so it cannot drift from it.
 */
export default function StackMap() {
  const [focus, setFocus] = useState(null);

  const toggle = (type, id) =>
    setFocus((f) => (f && f.type === type && f.id === id ? null : { type, id }));

  const techOf = useMemo(
    () => Object.fromEntries(mapProjects.map((p) => [p.id, projectTech(p)])),
    []
  );

  const litProjects = useMemo(() => {
    if (!focus) return null;
    if (focus.type === "project") return new Set([focus.id]);
    return new Set(mapProjects.filter((p) => techOf[p.id].includes(focus.id)).map((p) => p.id));
  }, [focus, techOf]);

  const litTech = useMemo(() => {
    if (!focus) return null;
    return focus.type === "tech" ? new Set([focus.id]) : new Set(techOf[focus.id]);
  }, [focus, techOf]);

  let message = "Select a tool to see where I have used it, or a project to see what it is built with.";
  if (focus?.type === "tech") {
    const used = mapProjects.filter((p) => litProjects.has(p.id)).map((p) => p.title);
    const name = techById[focus.id].name;
    message = used.length
      ? `${name} is used in ${used.length} of ${mapProjects.length} projects: ${list(used)}.`
      : `${name} is part of my toolkit. It is not tied to a listed project yet.`;
  } else if (focus?.type === "project") {
    const p = mapProjects.find((x) => x.id === focus.id);
    const names = techOf[p.id].map((t) => techById[t].name);
    message = names.length
      ? `${p.title} uses ${names.length} ${names.length === 1 ? "tool" : "tools"}: ${list(names)}.`
      : `${p.title}: no tools listed yet.`;
  }

  return (
    <section id="stack" className="section" aria-labelledby="stack-title">
      <div className="wrap section-grid">
        <p className="label section-label">03 / Stack</p>

        <div className="section-body">
          <div className="section-head">
            <h2 id="stack-title">Tools, and where they ended up</h2>
          </div>

          <p className="map-message" role="status" aria-live="polite">
            {message}
            {focus && (
              <button type="button" className="text-link" onClick={() => setFocus(null)}>
                Clear
              </button>
            )}
          </p>

          <Reveal className="map">
            <div className="map-tools">
              {stackGroups.map((g) => (
                <div className="tool-group" key={g.id}>
                  <h3 className="label">{g.label}</h3>
                  <ul>
                    {g.items.map((t) => {
                      const selected = focus?.type === "tech" && focus.id === t.id;
                      const dim = litTech && !litTech.has(t.id);
                      return (
                        <li key={t.id}>
                          <button
                            type="button"
                            className={`tool${selected ? " is-selected" : ""}${dim ? " is-dim" : ""}${
                              litTech && litTech.has(t.id) && !selected ? " is-lit" : ""
                            }`}
                            aria-pressed={selected}
                            onClick={() => toggle("tech", t.id)}
                          >
                            <TechLogo id={t.id} />
                            <span>{t.name}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>

            <ul className="map-projects" aria-label="Projects">
              {mapProjects.map((p) => {
                const selected = focus?.type === "project" && focus.id === p.id;
                const dim = litProjects && !litProjects.has(p.id);
                return (
                  <li key={p.id}>
                    <button
                      type="button"
                      className={`map-project${selected ? " is-selected" : ""}${dim ? " is-dim" : ""}${
                        litProjects && litProjects.has(p.id) && !selected ? " is-lit" : ""
                      }`}
                      aria-pressed={selected}
                      onClick={() => toggle("project", p.id)}
                    >
                      <span className="map-project-title">{p.title}</span>
                      <span className="map-project-kind">{p.kind}</span>
                      <span className="map-project-tech">
                        {techOf[p.id].length
                          ? techOf[p.id].map((t) => techById[t].name).join(", ")
                          : "Stack not listed"}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
