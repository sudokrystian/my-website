import { useEffect, useRef } from "react";
import { animateWisps } from "../motion/wisps";

export default function CastleWisps() {
  const sky = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = sky.current!;
    if (!window.IntersectionObserver) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stop: (() => void) | undefined;
    let visible = false;
    function sync() {
      if (visible && !preference.matches && !document.hidden) {
        stop ??= animateWisps(canvas);
      } else {
        stop?.();
        stop = undefined;
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(canvas);
    preference.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      stop?.();
    };
  }, []);

  return <canvas className="castle-sky" ref={sky} aria-hidden="true" />;
}
