const words = ["Design", "Develop", "Experiment", "Build", "Create"];

export default function Marquee({ tone = "purple" }) {
  const run = (k) => (
    <ul className="marquee-run" aria-hidden={k > 0 ? "true" : undefined} key={k}>
      {words.map((w, i) => (
        <li key={w}>
          <span className={i % 2 ? "outline" : ""}>{w}</span>
          <span className="marquee-sep" aria-hidden="true">✦</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`marquee marquee-${tone}`} role="presentation">
      <div className="marquee-track">{[0, 1].map(run)}</div>
    </div>
  );
}
