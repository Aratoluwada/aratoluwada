import { useEffect, useState } from "react";
import { FaArrowLeft } from "react-icons/fa6";
import TicTacToe from "./TicTacToe.jsx";
import MemoryMatch from "./MemoryMatch.jsx";
import Wordle from "./Wordle.jsx";
import RockPaperScissors from "./RockPaperScissors.jsx";

const GAMES = [
  { id: "tictactoe", name: "Tic tac toe", C: TicTacToe },
  { id: "memory", name: "Memory match", C: MemoryMatch },
  { id: "word", name: "Word guess", C: Wordle },
  { id: "rps", name: "Rock paper scissors", C: RockPaperScissors },
];

const fromHash = () => GAMES.find((g) => g.id === location.hash.slice(1))?.id || GAMES[0].id;

export default function Games() {
  const [id, setId] = useState(fromHash);

  useEffect(() => {
    const on = () => setId(fromHash());
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);

  const choose = (g) => { setId(g); history.replaceState(null, "", `#${g}`); };
  const Game = GAMES.find((g) => g.id === id).C;

  return (
    <>
      <header className="g-top">
        <div className="wrap g-top-in">
          <a className="g-back" href="/">
            <FaArrowLeft aria-hidden="true" /> Back to portfolio
          </a>
          <p className="mono">Games corner</p>
        </div>
      </header>

      <main id="main" className="wrap g-main">
        <div className="g-head">
          <h1 className="display">
            Take a <span className="outline">break.</span>
          </h1>
          <p>A few small games between the code. Pick one and play.</p>
        </div>

        <div className="g-tabs" role="group" aria-label="Choose a game">
          {GAMES.map((g) => (
            <button key={g.id} type="button" className={g.id === id ? "on" : ""} aria-pressed={g.id === id} onClick={() => choose(g.id)}>
              {g.name}
            </button>
          ))}
        </div>

        <Game key={id} />
      </main>

      <footer className="g-foot">
        <div className="wrap">
          <p>© 2026 Aratoluwada Toluwade</p>
        </div>
      </footer>
    </>
  );
}
