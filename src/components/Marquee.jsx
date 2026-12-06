import TechIcon from "./TechIcon.jsx";
import { stackGroups } from "../data/stack.js";

const words = ["Design", "Develop", "Experiment", "Build", "Create"];
const tools = stackGroups.flatMap((g) => g.items);

export default function Marquee({ tone = "purple", kind = "words" }) {
  const run = (k) => (
    <ul
      className="marquee-run"
      aria-hidden={k > 0 ? "true" : undefined}
      aria-label={k === 0 && kind === "tools" ? "Tools I use" : undefined}
      key={k}
    >
      {kind === "tools"
        ? tools.map((t) => (
            <li key={t.id} className="tool">
              <span className="tool-pill">
                <TechIcon id={t.id} label={t.name} />
                {t.name}
              </span>
            </li>
          ))
        : words.map((w, i) => (
            <li key={w}>
              <span className={i % 2 ? "outline" : ""}>{w}</span>
              <span className="marquee-sep" aria-hidden="true">✦</span>
            </li>
          ))}
    </ul>
  );
  return (
    <div className={`marquee-wrap marquee-wrap-${kind}`}>
      <div className={`marquee marquee-${tone} marquee-${kind}`} role="presentation">
        <div className="marquee-track">{[0, 1].map(run)}</div>
      </div>
    </div>
  );
}
