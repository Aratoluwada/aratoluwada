import { useEffect, useRef, useState } from "react";
import { FaHandBackFist, FaHand, FaHandScissors } from "react-icons/fa6";
import Confetti from "./Confetti.jsx";
import { Rounds } from "./ui.jsx";

const MOVES = [
  { id: "rock", name: "Rock", Icon: FaHandBackFist, beats: "scissors" },
  { id: "paper", name: "Paper", Icon: FaHand, beats: "rock" },
  { id: "scissors", name: "Scissors", Icon: FaHandScissors, beats: "paper" },
];
const by = Object.fromEntries(MOVES.map((m) => [m.id, m]));
const zero = { you: 0, cpu: 0, draw: 0 };

export default function RockPaperScissors() {
  const [total, setTotal] = useState(0);
  const [score, setScore] = useState(zero);
  const [last, setLast] = useState(null); // { you, cpu, out }
  const [busy, setBusy] = useState(false);
  const timer = useRef();

  const played = score.you + score.cpu + score.draw;
  const over = total > 0 && played >= total;
  useEffect(() => () => clearTimeout(timer.current), []);

  const reset = (n = total) => { clearTimeout(timer.current); setTotal(n); setScore(zero); setLast(null); setBusy(false); };

  function pick(id) {
    if (busy || over) return;
    const cpu = MOVES[Math.floor(Math.random() * 3)].id;
    const out = id === cpu ? "draw" : by[id].beats === cpu ? "you" : "cpu";
    setLast({ you: id, cpu, out });
    setScore((s) => ({ ...s, [out]: s[out] + 1 }));
    setBusy(true);
    timer.current = setTimeout(() => setBusy(false), 1200);
  }

  let verdict = null;
  if (over) {
    if (score.you === score.cpu) verdict = { text: "The match is a draw", good: false };
    else verdict = score.you > score.cpu ? { text: "You win the match!", good: true } : { text: "The computer wins the match", good: false };
  }
  const status = !last ? "Pick your move." : last.out === "draw" ? "It's a draw." : last.out === "you" ? `${by[last.you].name} beats ${by[last.cpu].name}. You win the round!` : `${by[last.cpu].name} beats ${by[last.you].name}. Computer wins the round.`;

  return (
    <section className="ttt" aria-labelledby="rps-title">
      <div className="ttt-head">
        <p className="mono">Game 04</p>
        <h2 id="rps-title" className="display">Rock paper scissors</h2>
      </div>

      <div className="ttt-opts"><Rounds total={total} onChange={reset} /></div>

      <div className="ttt-score" aria-label="Score">
        <div className="sc sc-x"><span className="mono">You</span><b>{score.you}</b></div>
        <div className="sc sc-d"><span className="mono">Draws</span><b>{score.draw}</b></div>
        <div className="sc sc-o"><span className="mono">Computer</span><b>{score.cpu}</b></div>
      </div>

      {total > 0 && <p className="mono ttt-round">{over ? "Match over" : `Round ${played + 1} of ${total}`}</p>}
      <p className="ttt-status" role="status" aria-live="polite">{status}</p>

      <div className="rps-arena" aria-hidden={!last}>
        <div className={`rps-pick${last?.out === "you" ? " won" : ""}`}>
          <span className="mono">You</span>
          {last ? (() => { const I = by[last.you].Icon; return <I />; })() : <b>?</b>}
        </div>
        <span className="rps-vs mono">vs</span>
        <div className={`rps-pick${last?.out === "cpu" ? " won" : ""}`}>
          <span className="mono">Computer</span>
          {last ? (() => { const I = by[last.cpu].Icon; return <I />; })() : <b>?</b>}
        </div>
      </div>

      <div className="rps-moves">
        {MOVES.map(({ id, name, Icon }) => (
          <button key={id} type="button" className="rps-move" onClick={() => pick(id)} disabled={busy || over}>
            <Icon aria-hidden="true" />
            <span>{name}</span>
          </button>
        ))}
      </div>

      {verdict && (
        <div className={`ttt-verdict${verdict.good ? " good" : ""}`} role="alert">
          <b>{verdict.text}</b>
          <span className="mono">Final score {score.you} : {score.cpu}{score.draw ? ` (${score.draw} drawn)` : ""}</span>
        </div>
      )}
      {verdict?.good && <Confetti />}

      <div className="ttt-actions">
        <button type="button" className="btn btn-primary" onClick={() => reset()}>{over ? "New match" : "Reset score"}</button>
      </div>
    </section>
  );
}
