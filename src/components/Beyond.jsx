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
              My degree is Mechatronics Engineering, so I also work with embedded systems and IoT: an
              ESP32 or Arduino on one side, an interface on the other. Gridwatch, a solar monitoring
              dashboard, and a phone-controlled beverage dispenser prototype are where the two meet.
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
