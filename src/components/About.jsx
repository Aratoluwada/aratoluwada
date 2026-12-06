import Reveal from "./Reveal.jsx";

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="wrap section-grid">
        <p className="label section-label">01 / About</p>

        <div className="section-body">
          <Reveal>
            <h2 id="about-title" className="pull">
              I like building things that sit between the screen and the real world.
            </h2>
          </Reveal>

          <div className="about-cols">
            <Reveal className="prose">
              <p>
                I'm studying Mechatronics Engineering at the Federal University of Agriculture,
                Abeokuta, and I work as a frontend developer, mostly in React and JavaScript.
              </p>
              <p>
                What keeps me interested is the point where the two meet: an ESP32 sending solar
                readings to a dashboard, a phone controlling a dispenser, a school website with a
                registration form. I'm curious about IoT, electronics and AI, and I like products
                that solve real problems.
              </p>
              <p>
                I learn by making things, breaking them, and debugging until they work.
              </p>
            </Reveal>

            <Reveal as="dl" className="facts">
              <div>
                <dt>Studying</dt>
                <dd>Mechatronics Engineering, FUNAAB</dd>
              </div>
              <div>
                <dt>Focus</dt>
                <dd>Frontend development, embedded systems, IoT</dd>
              </div>
              <div>
                <dt>Works in</dt>
                <dd>React, JavaScript, C++ for ESP32 and Arduino</dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd>Nigeria</dd>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
