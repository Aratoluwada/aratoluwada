import { useEffect, useRef, useState } from "react";
import TechIcon from "../components/TechIcon.jsx";
import { techById } from "../data/stack.js";
import Confetti from "./Confetti.jsx";
import { Seg } from "./ui.jsx";

const IDS = ["react", "js", "html", "css", "cpp", "arduino", "esp32", "git", "github", "vite", "firebase", "bootstrap"];
const LEVELS = { 6: "Easy", 8: "Medium", 12: "Hard" };

const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const deal = (pairs) => shuffle(shuffle(IDS).slice(0, pairs).flatMap((id) => [id, id])).map((id, n) => ({ n, id }));

const readBest = () => { try { return JSON.parse(localStorage.getItem("mm-best") || "{}"); } catch { return {}; } };
const saveBest = (b) => { try { localStorage.setItem("mm-best", JSON.stringify(b)); } catch { /* private mode */ } };

export default function MemoryMatch() {
  const [pairs, setPairs] = useState(8);
  const [cards, setCards] = useState(() => deal(8));
  const [open, setOpen] = useState([]);
  const [done, setDone] = useState([]); // matched card ids (tech ids)
  const [moves, setMoves] = useState(0);
  const [secs, setSecs] = useState(0);
  const [best, setBest] = useState(readBest);
  const [running, setRunning] = useState(false);
  const lock = useRef(false);

  const won = done.length === pairs;

  useEffect(() => {
    if (!running || won) return;
    const id = setInterval(() => setSecs((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [running, won]);

  useEffect(() => {
    if (!won) return;
    const prev = best[pairs];
    if (!prev || moves < prev.moves || (moves === prev.moves && secs < prev.secs)) {
      const nb = { ...best, [pairs]: { moves, secs } };
      setBest(nb); saveBest(nb);
    }
  }, [won]); // eslint-disable-line react-hooks/exhaustive-deps

  function newGame(p = pairs) {
    setPairs(p); setCards(deal(p)); setOpen([]); setDone([]); setMoves(0); setSecs(0);
    setRunning(false); lock.current = false;
  }

  function flip(card) {
    if (lock.current || won || open.includes(card.n) || done.includes(card.id)) return;
    setRunning(true);
    const next = [...open, card.n];
    setOpen(next);
    if (next.length === 2) {
      setMoves((m) => m + 1);
      const [a, b] = next.map((n) => cards[n]);
      if (a.id === b.id) { setDone((d) => [...d, a.id]); setOpen([]); }
      else { lock.current = true; setTimeout(() => { setOpen([]); lock.current = false; }, 850); }
    }
  }

  const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  const bestHere = best[pairs];

  return (
    <section className="ttt" aria-labelledby="mm-title">
      <div className="ttt-head">
        <p className="mono">Game 02</p>
        <h2 id="mm-title" className="display">Memory match</h2>
      </div>

      <div className="ttt-opts">
        <Seg label="Level" value={pairs} onChange={newGame} items={Object.entries(LEVELS).map(([k, v]) => [Number(k), v])} />
      </div>

      <div className="ttt-score" aria-label="Stats">
        <div className="sc sc-x"><span className="mono">Moves</span><b>{moves}</b></div>
        <div className="sc sc-d"><span className="mono">Time</span><b>{fmt(secs)}</b></div>
        <div className="sc sc-o"><span className="mono">Best</span><b>{bestHere ? bestHere.moves : "-"}</b></div>
      </div>

      <p className="ttt-status" role="status" aria-live="polite">
        {won ? `All ${pairs} pairs found!` : "Find the matching pairs."}
      </p>

      <div className="mm-grid">
        {cards.map((c) => {
          const shown = open.includes(c.n) || done.includes(c.id);
          const name = techById[c.id]?.name || c.id;
          return (
            <button
              key={c.n}
              type="button"
              className={`mm-card${shown ? " up" : ""}${done.includes(c.id) ? " ok" : ""}`}
              onClick={() => flip(c)}
              aria-label={shown ? name : "Hidden card"}
              aria-pressed={shown}
            >
              {shown ? (<><TechIcon id={c.id} /><span>{name}</span></>) : <b aria-hidden="true">?</b>}
            </button>
          );
        })}
      </div>

      {won && (
        <div className="ttt-verdict good" role="alert">
          <b>You matched them all!</b>
          <span className="mono">{moves} moves in {fmt(secs)}</span>
        </div>
      )}
      {won && <Confetti />}

      <div className="ttt-actions">
        <button type="button" className="btn btn-primary" onClick={() => newGame()}>{won ? "Play again" : "Shuffle again"}</button>
      </div>
    </section>
  );
}
