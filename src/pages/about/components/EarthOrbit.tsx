import { useEffect, useRef } from "react";
import { startEarth } from "../motion/earth";
import "../styles/earth-orbit.scss";

export default function EarthOrbit() {
  const globe = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = globe.current;
    if (!canvas || !window.IntersectionObserver) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let lost = false;
    let earth: ReturnType<typeof startEarth>;

    const update = () => {
      const active = visible && !motion.matches && !document.hidden;
      if (active && !lost) earth ??= startEarth(canvas);
      canvas.parentElement?.classList.toggle("in-orbit", active);
      earth?.play(active);
    };

    const onLost = (event: Event) => {
      event.preventDefault();
      lost = true;
      canvas.style.visibility = "hidden";
      earth?.dispose();
      earth = undefined;
    };
    const onRestored = () => {
      lost = false;
      canvas.style.removeProperty("visibility");
      update();
    };
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(canvas);
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      earth?.dispose();
    };
  }, []);

  return (
    <div className="earth-orbit" aria-hidden="true">
      <div className="earth-surface">
        <canvas ref={globe} />
      </div>
      <div className="starlink-train">
        {Array.from({ length: 7 }, (_, i) => (
          <span key={i} style={{ animationDelay: `${-14 + i * 0.41}s` }} />
        ))}
      </div>
    </div>
  );
}
