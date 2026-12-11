// Small controls shared by the games.

export function Seg({ label, value, onChange, items }) {
  return (
    <div className="seg" role="group" aria-label={label}>
      <span className="mono">{label}</span>
      <div>
        {items.map(([v, t]) => (
          <button key={String(v)} type="button" className={value === v ? "on" : ""} aria-pressed={value === v} onClick={() => onChange(v)}>{t}</button>
        ))}
      </div>
    </div>
  );
}

const PRESETS = [0, 3, 5, 10];

// Number of rounds in a match: Endless (0), a preset, or any number up to 99.
export function Rounds({ total, onChange }) {
  const custom = PRESETS.includes(total) ? "" : total;
  return (
    <>
      <Seg label="Rounds" value={total} onChange={onChange} items={[[0, "Endless"], [3, "3"], [5, "5"], [10, "10"]]} />
      <label className="seg custom">
        <span className="mono">Or pick your own number</span>
        <input type="number" inputMode="numeric" min="1" max="99" placeholder="e.g. 7" value={custom}
          onChange={(e) => onChange(Math.max(0, Math.min(99, parseInt(e.target.value, 10) || 0)))} />
      </label>
    </>
  );
}
