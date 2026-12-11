import { useEffect, useMemo, useState } from "react";
import Confetti from "./Confetti.jsx";

const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

function judge(b) {
  for (const l of LINES) {
    const [a, c, d] = l;
    if (b[a] && b[a] === b[c] && b[a] === b[d]) return { winner: b[a], line: l };
  }
  return b.every(Boolean) ? { winner: "draw", line: [] } : null;
}

// Perfect play: score from the point of view of `me`.
function minimax(b, turn, me, depth) {
  const r = judge(b);
  if (r) return r.winner === me ? 10 - depth : r.winner === "draw" ? 0 : depth - 10;
  const next = turn === "X" ? "O" : "X";
  const scores = [];
  b.forEach((v, i) => {
    if (v) return;
    const nb = b.slice(); nb[i] = turn;
    scores.push(minimax(nb, next, me, depth + 1));
  });
  return turn === me ? Math.max(...scores) : Math.min(...scores);
}

function pickMove(b, me, level) {
  const open = b.map((v, i) => (v ? -1 : i)).filter((i) => i >= 0);
  if (level === "easy") return open[Math.floor(Math.random() * open.length)];
  const opp = me === "X" ? "O" : "X";
  let best = -Infinity, moves = [];
  for (const i of open) {
    const nb = b.slice(); nb[i] = me;
    const s = minimax(nb, opp, me, 1);
    if (s > best) { best = s; moves = [i]; } else if (s === best) moves.push(i);
  }
  return moves[Math.floor(Math.random() * moves.length)];
}

const empty = () => Array(9).fill(null);

export default function TicTacToe() {
  const [mode, setMode] = useState("cpu"); // cpu | two
  const [level, setLevel] = useState("hard"); // easy | hard
  const [mine, setMine] = useState("X"); // your mark vs computer
  const [board, setBoard] = useState(empty);
  const [turn, setTurn] = useState("X");
  const [score, setScore] = useState({ X: 0, O: 0, draw: 0 });
  const [total, setTotal] = useState(0); // rounds in the match, 0 = endless

  const played = score.X + score.O + score.draw;
  const matchOver = total > 0 && played >= total;

  const result = useMemo(() => judge(board), [board]);
  const cpu = mode === "cpu" ? (mine === "X" ? "O" : "X") : null;
  const cpuTurn = cpu && !result && !matchOver && turn === cpu;

  // Record the finished round once.
  useEffect(() => {
    if (result) setScore((s) => ({ ...s, [result.winner]: s[result.winner] + 1 }));
  }, [result]);

  // After a win, loss or draw, clear the board on its own after a few seconds.
  const [left, setLeft] = useState(0);
  useEffect(() => {
    if (!result) return;
    if (total > 0 && played + 1 >= total) return; // last round: stay on the final board
    setLeft(4);
    const tick = setInterval(() => setLeft((n) => n - 1), 1000);
    const done = setTimeout(newRound, 4000);
    return () => { clearInterval(tick); clearTimeout(done); };
  }, [result]); // eslint-disable-line react-hooks/exhaustive-deps

  // Computer move, with a short pause so it feels like a reply.
  useEffect(() => {
    if (!cpuTurn) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = setTimeout(() => play(pickMove(board, cpu, level)), calm ? 0 : 450);
    return () => clearTimeout(id);
  }, [cpuTurn, board]); // eslint-disable-line react-hooks/exhaustive-deps

  function play(i) {
    setBoard((b) => {
      if (b[i] || judge(b)) return b;
      const nb = b.slice(); nb[i] = turn; return nb;
    });
    setTurn((t) => (t === "X" ? "O" : "X"));
  }

  const click = (i) => {
    if (board[i] || result || matchOver || cpuTurn) return;
    play(i);
  };

  const newRound = () => { setBoard(empty()); setTurn("X"); };
  const resetAll = () => { newRound(); setScore({ X: 0, O: 0, draw: 0 }); };
  const change = (fn) => (v) => { fn(v); newRound(); setScore({ X: 0, O: 0, draw: 0 }); };
  const setRounds = (n) => { setTotal(n); newRound(); setScore({ X: 0, O: 0, draw: 0 }); };
  const presets = [0, 3, 5, 10];
  const customVal = presets.includes(total) ? "" : total;

  const names = mode === "cpu"
    ? { [mine]: "You", [cpu]: "Computer" }
    : { X: "Player X", O: "Player O" };

  // Overall result once the chosen number of rounds is done.
  let verdict = null;
  if (matchOver) {
    if (score.X === score.O) verdict = { text: "The match is a draw", good: false };
    else {
      const w = score.X > score.O ? "X" : "O";
      if (mode === "cpu") verdict = w === mine ? { text: "You win the match!", good: true } : { text: "The computer wins the match", good: false };
      else verdict = { text: `${names[w]} wins the match!`, good: true };
    }
  }

  let status;
  if (result?.winner === "draw") status = "It's a draw.";
  else if (result) status = mode === "cpu" ? (result.winner === mine ? "You win!" : "The computer wins.") : `${names[result.winner]} wins!`;
  else if (cpuTurn) status = "Computer is thinking…";
  else status = mode === "cpu" ? "Your turn." : `${names[turn]}'s turn.`;
  if (result && left > 0) status += ` New round in ${left}…`;

  return (
    <section className="ttt" aria-labelledby="ttt-title">
      <div className="ttt-head">
        <p className="mono">Game 01</p>
        <h2 id="ttt-title" className="display">Tic tac toe</h2>
      </div>

      <div className="ttt-opts">
        <Seg label="Rounds" value={total} onChange={setRounds} items={[[0, "Endless"], [3, "3"], [5, "5"], [10, "10"]]} />
        <label className="seg custom">
          <span className="mono">Or pick your own number</span>
          <input type="number" inputMode="numeric" min="1" max="99" placeholder="e.g. 7" value={customVal}
            onChange={(e) => { const n = Math.max(0, Math.min(99, parseInt(e.target.value, 10) || 0)); setRounds(n); }} />
        </label>
        <Seg label="Play against" value={mode} onChange={change(setMode)} items={[["cpu", "Computer"], ["two", "A friend"]]} />
        {mode === "cpu" && (
          <>
            <Seg label="Level" value={level} onChange={change(setLevel)} items={[["easy", "Easy"], ["hard", "Unbeatable"]]} />
            <Seg label="You are" value={mine} onChange={change(setMine)} items={[["X", "X (goes first)"], ["O", "O"]]} />
          </>
        )}
      </div>

      <div className="ttt-score" aria-label="Score">
        <div className="sc sc-x"><span className="mono">{names.X}</span><b>{score.X}</b></div>
        <div className="sc sc-d"><span className="mono">Draws</span><b>{score.draw}</b></div>
        <div className="sc sc-o"><span className="mono">{names.O}</span><b>{score.O}</b></div>
      </div>

      {total > 0 && <p className="mono ttt-round">{matchOver ? "Match over" : `Round ${played + 1} of ${total}`}</p>}
      <p className="ttt-status" role="status" aria-live="polite">{status}</p>

      <div className="ttt-board" role="grid" aria-label="Tic tac toe board">
        {board.map((v, i) => {
          const win = result?.line.includes(i);
          return (
            <button
              key={i}
              type="button"
              role="gridcell"
              className={`cell${v ? ` m-${v}` : ""}${win ? " win" : ""}`}
              onClick={() => click(i)}
              disabled={!!v || !!result || cpuTurn}
              aria-label={`Row ${Math.floor(i / 3) + 1}, column ${(i % 3) + 1}, ${v ?? "empty"}`}
            >
              {v}
            </button>
          );
        })}
      </div>

      {verdict && (
        <div className={`ttt-verdict${verdict.good ? " good" : ""}`} role="alert">
          <b>{verdict.text}</b>
          <span className="mono">Final score {score.X} : {score.O}{score.draw ? ` (${score.draw} drawn)` : ""}</span>
        </div>
      )}
      {verdict?.good && <Confetti />}

      <div className="ttt-actions">
        <button type="button" className="btn btn-primary" onClick={matchOver ? () => setRounds(total) : newRound}>{matchOver ? "New match" : result ? "Play now" : "Restart round"}</button>
        <button type="button" className="btn" onClick={resetAll}>Reset score</button>
      </div>
    </section>
  );
}

function Seg({ label, value, onChange, items }) {
  return (
    <div className="seg" role="group" aria-label={label}>
      <span className="mono">{label}</span>
      <div>
        {items.map(([v, t]) => (
          <button key={v} type="button" className={value === v ? "on" : ""} aria-pressed={value === v} onClick={() => onChange(v)}>{t}</button>
        ))}
      </div>
    </div>
  );
}
