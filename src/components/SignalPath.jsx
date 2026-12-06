import { useCallback, useEffect, useRef, useState } from "react";
import { flows, flowList } from "../data/flows.js";
import { useReducedMotion } from "../hooks.js";

const STEP_MS = 650;

/**
 * A four-stage chain showing how data moves through one of the projects.
 * "Run signal" sends a pulse down the chain. Any stage can be opened to read
 * what happens there. With reduced motion the pulse is skipped.
 */
export default function SignalPath({ flowId = "telemetry", compact = false, autoStart = false, onJump }) {
  const reduced = useReducedMotion();
  const [mode, setMode] = useState(flowId);
  const [active, setActive] = useState(-1);
  const [running, setRunning] = useState(false);
  const timer = useRef(null);
  const flow = flows[mode];
  const last = flow.stages.length - 1;

  const stop = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
    setRunning(false);
  }, []);

  const run = useCallback(() => {
    stop();
    if (reduced) {
      setActive(last);
      return;
    }
    let i = 0;
    setActive(0);
    setRunning(true);
    timer.current = setInterval(() => {
      i += 1;
      setActive(i);
      if (i >= last) stop();
    }, STEP_MS);
  }, [reduced, last, stop]);

  // One gentle demonstration shortly after load, so the interaction explains itself.
  useEffect(() => {
    if (!autoStart || reduced) return undefined;
    const t = setTimeout(run, 1100);
    return () => clearTimeout(t);
    // Run once on mount only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => stop, [stop]);

  const choose = (id) => {
    if (id === mode) return;
    stop();
    setActive(-1);
    setMode(id);
  };

  const toggleStage = (i) => {
    stop();
    setActive((cur) => (cur === i ? -1 : i));
  };

  let status = "Press Run signal, or open any stage.";
  if (running) status = `Stage ${active + 1} of ${last + 1}: ${flow.stages[active].name}`;
  else if (active === last) status = flow.done;
  else if (active >= 0) status = `Stage ${active + 1} of ${last + 1}: ${flow.stages[active].name}`;

  return (
    <section className={`signal${compact ? " is-compact" : ""}`} aria-label="Signal path diagram">
      <div className="signal-head">
        <p className="label">Signal path</p>
        {!compact && (
          <div className="segmented" role="group" aria-label="Choose a system">
            {flowList.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={mode === f.id}
                onClick={() => choose(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <p className="signal-caption">
        <strong>{flow.projectName}.</strong> {flow.caption}
      </p>

      <ol className="signal-chain">
        {flow.stages.map((s, i) => {
          const state =
            active < 0 ? "idle" : i < active ? "passed" : i === active ? "current" : "waiting";
          return (
            <li key={`${mode}-${s.name}`} className={`stage is-${state}`}>
              <button
                type="button"
                className="stage-btn"
                aria-expanded={active === i}
                onClick={() => toggleStage(i)}
              >
                <span className="stage-marker" aria-hidden="true" />
                <span className="stage-num">0{i + 1}</span>
                <span className="stage-name">{s.name}</span>
                <span className="stage-kind">{s.kind}</span>
              </button>
              {active === i && (
                <div className="stage-detail">
                  <p>{s.text}</p>
                  {s.tech.length > 0 && (
                    <ul className="chips" aria-label="Technologies at this stage">
                      {s.tech.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ol>

      <div className="signal-foot">
        <button type="button" className="btn btn-small" onClick={run} disabled={running}>
          {running ? "Running" : active === last ? "Run again" : "Run signal"}
        </button>
        <p className="signal-status" role="status" aria-live="polite">
          {status}
        </p>
        {!compact && onJump && (
          <button type="button" className="text-link" onClick={() => onJump(flow.projectId)}>
            See {flow.projectName}
          </button>
        )}
      </div>
    </section>
  );
}
