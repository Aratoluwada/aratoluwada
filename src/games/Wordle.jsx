import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FaShuffle } from "react-icons/fa6";
import Confetti from "./Confetti.jsx";
import answers from "./data/answers.json";

const ROWS = 6, COLS = 5;
const KEYS = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];

// Standard scoring, including repeated letters.
function score(guess, answer) {
  const res = Array(COLS).fill("absent");
  const left = {};
  for (let i = 0; i < COLS; i++) {
    if (guess[i] === answer[i]) res[i] = "correct";
    else left[answer[i]] = (left[answer[i]] || 0) + 1;
  }
  for (let i = 0; i < COLS; i++) {
    if (res[i] === "correct") continue;
    if (left[guess[i]] > 0) { res[i] = "present"; left[guess[i]]--; }
  }
  return res;
}

const pick = () => answers[Math.floor(Math.random() * answers.length)];
const rank = { absent: 0, present: 1, correct: 2 };

export default function Wordle() {
  const [answer, setAnswer] = useState(pick);
  const [rows, setRows] = useState([]); // { word, marks }
  const [cur, setCur] = useState("");
  const [msg, setMsg] = useState("");
  const [valid, setValid] = useState(null);
  const msgTimer = useRef();

  useEffect(() => {
    let live = true;
    import("./data/guesses.json").then((m) => live && setValid(new Set(m.default)));
    return () => { live = false; };
  }, []);

  const won = rows.length > 0 && rows[rows.length - 1].word === answer;
  const lost = !won && rows.length >= ROWS;
  const over = won || lost;

  const flash = (t) => { setMsg(t); clearTimeout(msgTimer.current); msgTimer.current = setTimeout(() => setMsg(""), 1800); };

  const submit = useCallback(() => {
    if (cur.length < COLS) return flash("Not enough letters");
    if (valid && !valid.has(cur)) return flash("Not in the word list");
    setMsg("");
    setRows((r) => [...r, { word: cur, marks: score(cur, answer) }]);
    setCur("");
  }, [cur, valid, answer]);

  const type = useCallback((k) => {
    if (over) return;
    if (k === "enter") submit();
    else if (k === "back") setCur((c) => c.slice(0, -1));
    else if (/^[a-z]$/.test(k)) setCur((c) => (c.length < COLS ? c + k : c));
  }, [over, submit]);

  useEffect(() => {
    const on = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "Enter") { if (e.target.closest?.("button")) return; e.preventDefault(); type("enter"); }
      else if (e.key === "Backspace") type("back");
      else if (/^[a-zA-Z]$/.test(e.key)) type(e.key.toLowerCase());
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [type]);

  useEffect(() => () => clearTimeout(msgTimer.current), []);

  const keyState = useMemo(() => {
    const m = {};
    rows.forEach(({ word, marks }) => word.split("").forEach((l, i) => { if (!(l in m) || rank[marks[i]] > rank[m[l]]) m[l] = marks[i]; }));
    return m;
  }, [rows]);

  const restart = () => { setAnswer(pick()); setRows([]); setCur(""); setMsg(""); };
  const grid = Array.from({ length: ROWS }, (_, r) => {
    if (r < rows.length) return rows[r].word.split("").map((l, i) => ({ l, m: rows[r].marks[i] }));
    if (r === rows.length && !over) return Array.from({ length: COLS }, (_, i) => ({ l: cur[i] || "", m: cur[i] ? "typing" : "" }));
    return Array.from({ length: COLS }, () => ({ l: "", m: "" }));
  });

  const status = won ? `You got it in ${rows.length} ${rows.length === 1 ? "guess" : "guesses"}! Tap the shuffle icon for a new word.` : lost ? `The word was ${answer.toUpperCase()}. Tap the shuffle icon for a new one.` : msg || `Guess ${rows.length + 1} of ${ROWS}`;

  return (
    <section className="ttt" aria-labelledby="wd-title">
      <div className="ttt-head">
        <p className="mono">Game 03</p>
        <h2 id="wd-title" className="display">Word guess</h2>
      </div>
      <p className="wd-how">Guess the five letter word in six tries. Purple means right letter, right spot. Yellow means right letter, wrong spot.</p>

      <p className="ttt-status" role="status" aria-live="polite">{status}</p>

      <div className="wd-grid" role="grid" aria-label="Guesses">
        {grid.map((row, r) => (
          <div className="wd-row" role="row" key={r}>
            {row.map((c, i) => (
              <div key={i} role="gridcell" className={`wd-cell ${c.m}`} aria-label={c.l ? `${c.l}, ${c.m === "typing" ? "typed" : c.m}` : "empty"}>{c.l}</div>
            ))}
          </div>
        ))}
      </div>

      <div className="wd-keys">
        {KEYS.map((row, ri) => (
          <div className="wd-krow" key={ri}>
            {row.split("").map((k) => (
              <button type="button" key={k} className={`wd-key ${keyState[k] || ""}`} onClick={() => type(k)} aria-label={k}>{k}</button>
            ))}
            {ri === 2 && <button type="button" className="wd-key wide" onClick={() => type("back")} aria-label="Delete">Del</button>}
          </div>
        ))}
      </div>

      {won && <Confetti />}
      <div className="wd-bar">
        <button type="button" className="btn btn-primary wd-enter" onClick={() => type("enter")} disabled={over}>Enter</button>
        <button type="button" className="btn wd-shuffle" onClick={restart} aria-label="Get a new word" title="New word">
          <FaShuffle aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
