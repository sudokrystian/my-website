import { useEffect, useRef } from "react";
import { playCapture } from "../motion/blackHole";

export default function BlackHole() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;
    const stop = playCapture(canvas.current!);
    motion.addEventListener("change", stop, { once: true });
    return () => {
      motion.removeEventListener("change", stop);
      stop();
    };
  }, []);

  return (
    <div className="black-hole" aria-hidden="true">
      <canvas ref={canvas} />
    </div>
  );
}
