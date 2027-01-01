import probe from "../../../home/assets/voyager.webp";
import signal from "../assets/sounds/voyager-signal.wav";
import { dt, type Point } from "../game/physics";
import {
  hitsVoyager,
  probeWidth,
  signalTick,
  voyagerPosition,
} from "../game/voyager";

export function recordGlint(tick: number, reduced: boolean) {
  // Catch the light at transmission, closest approach and departure.
  const elapsed = (tick - signalTick) * dt - 0.52;
  const distance = reduced
    ? Math.abs(elapsed)
    : Math.min(Math.abs(elapsed), Math.abs(elapsed - 4), Math.abs(elapsed - 8));
  return Math.exp(-((distance / 0.5) ** 2));
}

export function createVoyager() {
  const image = new Image();
  let ready = false;
  image.onload = () => {
    ready = true;
  };
  image.src = probe;
  const radio = new Audio(signal);
  radio.volume = 0.62;

  return {
    hits: (from: Point, to: Point, tick: number) =>
      ready && hitsVoyager(from, to, tick),
    tick(ticks: number) {
      if (ticks !== signalTick || radio.muted) return;
      radio.currentTime = 0;
      void radio.play().catch(() => {});
    },
    mute(muted: boolean) {
      if (radio.muted !== muted) radio.muted = muted;
    },
    silence() {
      radio.pause();
    },
    draw(c: CanvasRenderingContext2D, tick: number, reduced: boolean) {
      const position = voyagerPosition(tick);
      if (!ready || !position) return;
      const { progress, x, y } = position;
      const age = (tick - signalTick) * dt;
      c.save();
      c.translate(x, y);
      c.scale(probeWidth, probeWidth);
      c.globalAlpha = Math.min(0.85, progress * 10, (1 - progress) * 10);
      c.drawImage(image, -0.5, -0.35, 1, 0.7);
      // Golden Record coordinates on the shared Blender sprite.
      c.translate(0.0467, 0.13664);
      const glint = recordGlint(tick, reduced);
      if (glint > 0.01) {
        c.save();
        c.globalCompositeOperation = "lighter";
        const light = c.createRadialGradient(0, 0, 0, 0, 0, 0.5);
        light.addColorStop(0, "#ffffff");
        light.addColorStop(0.14, "#fff5ab");
        light.addColorStop(0.38, "#ffb12b88");
        light.addColorStop(1, "#ff9f1400");
        c.globalAlpha = glint;
        c.fillStyle = light;
        c.fillRect(-0.5, -0.5, 1, 1);
        // A narrow reflection keeps the record visible at small sprite sizes.
        c.scale(1.6, 0.1);
        c.fillRect(-0.5, -0.5, 1, 1);
        c.restore();
      }
      if (age >= 0 && age < 2) {
        c.strokeStyle = "#ffda84";
        c.lineWidth = 0.016;
        for (let i = 0; i < 3; i++) {
          const wave = reduced ? (i + 1) / 4 : age - i * 0.32;
          if (wave < 0 || wave > 1) continue;
          c.globalAlpha = 0.8 * (1 - wave);
          c.beginPath();
          c.arc(0, 0, 0.12 + wave * 0.55, 0.13, 1.28);
          c.stroke();
        }
      }
      c.restore();
    },
  };
}
