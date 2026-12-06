import { useEffect, useRef } from "react";

/** A small label that follows the pointer over elements with data-cursor. Mouse only. */
export default function CursorLabel() {
  const ref = useRef(null);
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    const el = ref.current;
    const move = (e) => {
      const t = e.target.closest?.("[data-cursor]");
      if (!t) return el.classList.remove("is-on");
      el.textContent = t.dataset.cursor;
      el.style.transform = `translate(${e.clientX + 16}px, ${e.clientY + 16}px)`;
      el.classList.add("is-on");
    };
    const hide = () => el.classList.remove("is-on");
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", hide);
    };
  }, []);
  return <div ref={ref} className="cursor-label mono" aria-hidden="true" />;
}
