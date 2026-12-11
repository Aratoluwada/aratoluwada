import { FaArrowLeft } from "react-icons/fa6";
import TicTacToe from "./TicTacToe.jsx";

export default function Games() {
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

        <TicTacToe />
      </main>

      <footer className="g-foot">
        <div className="wrap">
          <p>© 2026 Aratoluwada Toluwade</p>
        </div>
      </footer>
    </>
  );
}
