import TechIcon from "./TechIcon.jsx";
import Reveal from "./Reveal.jsx";

const groups = [
  {
    n: "01",
    title: "Frontend development",
    items: ["React", "JavaScript", "HTML5", "CSS3", "Responsive web development"],
    icons: ["react", "js", "html", "css"],
  },
  {
    n: "02",
    title: "UI and interface",
    items: [
      "Interface implementation",
      "Layout and composition",
      "Component-based development",
      "Responsive design",
      "Accessibility fundamentals",
    ],
  },
  {
    n: "03",
    title: "Tools and workflow",
    items: ["Git", "GitHub", "Vite", "Bootstrap", "Firebase"],
    icons: ["git", "github", "vite", "bootstrap", "firebase"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="skills" aria-labelledby="skills-title">
      <div className="wrap">
        <Reveal className="sec-head">
          <p className="mono sec-n">03 / Capabilities</p>
          <h2 id="skills-title" className="display sec-title">
            What I <span className="hl">work with</span>
          </h2>
        </Reveal>

        <ul className="skill-grid">
          {groups.map((g, i) => (
            <Reveal as="li" className={`skill skill-${i}`} key={g.n} style={{ "--d": `${i * 0.08}s` }}>
              <span className="skill-n display" aria-hidden="true">{g.n}</span>
              <h3 className="skill-title display">{g.title}</h3>
              <ul className="skill-items">
                {g.items.map((t, k) => (
                  <li key={t}>
                    {g.icons?.[k] ? <TechIcon id={g.icons[k]} /> : <span className="ticon ticon-dash" aria-hidden="true" />}
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
