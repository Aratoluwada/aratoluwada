import TechIcon from "./TechIcon.jsx";
import Reveal from "./Reveal.jsx";

export default function Beyond() {
  return (
    <section className="beyond" aria-labelledby="beyond-title">
      <div className="wrap">
        <Reveal className="beyond-box">
          <p className="mono sec-n">05 / Beyond the browser</p>
          <div className="beyond-body">
            <h2 id="beyond-title" className="display beyond-title">Beyond the browser</h2>
            <p>
              My degree is Mechatronics Engineering, so I'm as comfortable around hardware as I am in a
              browser. I like the place where software meets the physical world: microcontrollers,
              sensors, and the interfaces that make them easy to use.
            </p>
            <ul className="beyond-tags" aria-label="Related topics">
              {[["Embedded systems", ""], ["IoT", ""], ["ESP32", "esp32"], ["Arduino", "arduino"], ["C++", "cpp"]].map(([t, id]) => (
                <li className="chip" key={t}>{id && <TechIcon id={id} />}{t}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
