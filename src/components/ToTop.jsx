import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa6";

export default function ToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const on = () => setShow(window.scrollY > 700);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const up = () => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
  };

  return (
    <button type="button" className={`to-top${show ? " is-on" : ""}`} onClick={up} aria-label="Back to top" tabIndex={show ? 0 : -1}>
      <FaArrowUp aria-hidden="true" />
    </button>
  );
}
