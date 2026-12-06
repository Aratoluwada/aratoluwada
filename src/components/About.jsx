import Reveal from "./Reveal.jsx";

const facts = [
  ["Based in", "Abeokuta, Nigeria"],
  ["Studying", "Mechatronics Engineering, FUNAAB"],
  ["Works in", "React and JavaScript"],
  ["Also", "Graphic design, since 2023"],
];

export default function About() {
  return (
    <section id="about" className="about on-dark" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <Reveal className="about-head">
          <p className="mono sec-n">02 / About</p>
          <h2 id="about-title" className="display about-title">
            Design minded.<br />
            <span className="outline">Development</span> driven.
          </h2>
        </Reveal>

        <Reveal className="about-copy" style={{ "--d": ".1s" }}>
          <p>
            I'm a frontend developer, and I study Mechatronics Engineering at FUNAAB. I like the
            moment in a project when a design stops being a picture and starts to behave: a layout
            that holds up on a phone, a form that says what went wrong, a small detail that makes an
            interface feel considered.
          </p>
          <p>
            I mostly work in React and JavaScript. I started out making graphics, so I care about
            spacing, type and colour as much as the code behind them.
          </p>
          <p>
            I learn by building, breaking and debugging until it works. Right now I'm interning at
            SQI College of ICT, on front-end work.
          </p>
        </Reveal>

        <Reveal as="dl" className="about-facts" style={{ "--d": ".2s" }}>
          {facts.map(([k, v], i) => (
            <div key={k} className={`fact fact-${i}`}>
              <dt className="mono">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
