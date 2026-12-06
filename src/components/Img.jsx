import { useEffect, useRef, useState } from "react";

/**
 * Image with a skeleton placeholder. The frame keeps its shape while the file
 * loads, so nothing jumps. Pass `key={src}` when the source can change.
 */
export default function Img({ src, alt, w, h, ratio = "16 / 10", fit = "top", eager = false }) {
  const ref = useRef(null);
  const [state, setState] = useState("loading");

  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth > 0) setState("ready");
  }, [src]);

  return (
    <span className={`img-frame is-${state}`} style={{ aspectRatio: ratio }}>
      <img
        ref={ref}
        src={src}
        alt={alt}
        width={w}
        height={h}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        data-fit={fit}
        onLoad={() => setState("ready")}
        onError={() => setState("failed")}
      />
      {state === "failed" && <span className="img-failed">Image unavailable</span>}
    </span>
  );
}
