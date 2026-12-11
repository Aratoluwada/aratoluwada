import { useMemo } from "react";

const COLORS = ["#7041c7", "#f6c945", "#f27ba3", "#3560d8", "#452080", "#e8dcfa"];

// Pieces fall from the top once and the whole layer is removed by the parent.
export default function Confetti({ count = 90 }) {
  const calm = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 0.9,
        dur: 2.4 + Math.random() * 2,
        size: 8 + Math.random() * 8,
        drift: (Math.random() - 0.5) * 40,
        spin: 360 + Math.random() * 720,
        color: COLORS[i % COLORS.length],
        round: i % 3 === 0,
      })),
    [count]
  );
  if (calm) return null;
  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((p, i) => (
        <i
          key={i}
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.round ? p.size : p.size * 0.5,
            background: p.color,
            borderRadius: p.round ? "50%" : 2,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.dur}s`,
            "--drift": `${p.drift}vw`,
            "--spin": `${p.spin}deg`,
          }}
        />
      ))}
    </div>
  );
}
