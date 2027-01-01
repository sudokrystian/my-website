import { useEffect, useRef } from "react";
import sheet from "../assets/kluska-hunt.webp";
import {
  createChickenSprite,
  frames,
  wingbeatSeconds,
} from "../../games/periapsis/rendering/chickenSprite";
import { drawFeathers } from "../../games/periapsis/rendering/feathers";

// Choreography cues use the original storyboard clock, independent of the render rate.
const cueRate = 24;
const spriteRate = 60;
const duration = 6;
const landing = 75;
const columns = 20;
const tileWidth = 200;
const tileHeight = 128;

function ease(frame: number, start: number, end: number) {
  const t = Math.max(0, Math.min(1, (frame - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

function draw(
  c: CanvasRenderingContext2D,
  cat: HTMLImageElement,
  chicken: ReturnType<typeof createChickenSprite>,
  seconds: number,
) {
  const f = seconds * cueRate;
  const tile = Math.min(
    Math.round(seconds * spriteRate),
    duration * spriteRate - 1,
  );
  // The Blender sheet contains the poses. Move the paws along the ledge
  // and add the airborne arc in carousel coordinates.
  const jump =
    f >= 54 && f < landing
      ? Math.sin((Math.PI * (f - 54)) / (landing - 54))
      : 0;
  const x =
    119 +
    147 * ease(f, 10, 48) +
    213 * ease(f, 54, landing) +
    50 * ease(f, 121, 140);
  const floor = 164;
  const y =
    floor +
    82 -
    18 * ease(f, 1, 8) -
    64 * ease(f, 12, 21) -
    jump * 40 +
    132 * ease(f, 126, 144);

  // The tighter Blender camera puts the ground pivot at (116, 121.6).
  const scale = 1.125;
  c.drawImage(
    cat,
    (tile % columns) * tileWidth,
    Math.floor(tile / columns) * tileHeight,
    tileWidth,
    tileHeight,
    x - 116 * scale,
    y - 121.6 * scale,
    tileWidth * scale,
    tileHeight * scale,
  );

  if (f < landing) {
    const grab = ease(f, 62, 65);
    // Follow the forepaws as Kluska rolls forward and reaches for the ledge.
    const fall = Math.max(0, (f - 65) / (landing - 65));
    const tuck = ease(f, 65, landing);
    const bird = {
      x:
        (1 - grab) * (-32 + 465 * ease(f, 0, 65)) + grab * (x + 82 - 13 * tuck),
      y:
        (1 - grab) * (54 + 11 * Math.sin(seconds * 6)) +
        grab * (y - 79 + 67 * fall ** 1.65),
    };
    chicken.drawSprite(
      c,
      bird,
      tuck * 1.4,
      true,
      Math.floor((seconds * frames) / wingbeatSeconds) % frames,
    );
  } else if (f < landing + cueRate) {
    drawFeathers(c, { x: 548, y: floor - 18 }, (f - landing) / cueRate);
  }

  // One stray feather settles on her nose, then falls as she turns away.
  if (f >= 88 && f < 128) {
    const drift = ease(f, 88, 100);
    const drop = ease(f, 118, 128);
    c.save();
    c.globalAlpha = ease(f, 88, 94) * (1 - drop);
    c.translate(484 + 25 * (1 - drift) + 18 * drop, 85 * drift + 74 * drop);
    c.rotate(-0.55 + 3 * (1 - drift) + 2 * drop);
    c.fillStyle = "#fffdf3";
    c.beginPath();
    c.moveTo(0, 0);
    c.quadraticCurveTo(6, -7, 15, -2);
    c.quadraticCurveTo(8, 5, 0, 0);
    c.fill();
    c.restore();
  }
}

export default function KluskaHunt({ enabled }: { enabled: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const played = useRef(false);
  useEffect(() => {
    const stage = canvas.current;
    if (!enabled || played.current || !stage || !window.IntersectionObserver)
      return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;
    const c = stage.getContext("2d");
    if (!c) return;
    c.setTransform(2, 0, 0, 2, 0, 0);
    let cancelled = false;
    let request = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.9 || cancelled)
          return;
        observer.disconnect();
        const cat = new Image();
        cat.src = sheet;
        const chicken = createChickenSprite(58);
        Promise.all([cat.decode(), chicken.image.decode()])
          .then(() => {
            if (cancelled) return;
            played.current = true;
            const start = performance.now();
            const tick = (now: number) => {
              c.clearRect(0, 0, 760, 164);
              const elapsed = Math.max(0, (now - start) / 1000);
              if (elapsed >= duration) return stop();
              draw(c, cat, chicken, elapsed);
              request = requestAnimationFrame(tick);
            };
            request = requestAnimationFrame(tick);
          })
          .catch(stop);
      },
      { threshold: 0.9, rootMargin: "-60px 0px -72px 0px" },
    );
    const stop = () => {
      cancelled = true;
      observer.disconnect();
      cancelAnimationFrame(request);
      c.clearRect(0, 0, 760, 164);
      motion.removeEventListener("change", stop);
    };
    observer.observe(stage);
    motion.addEventListener("change", stop);
    return stop;
  }, [enabled]);
  return (
    <canvas
      className="kluska-hunt"
      ref={canvas}
      aria-hidden="true"
      width={1520}
      height={328}
    />
  );
}
