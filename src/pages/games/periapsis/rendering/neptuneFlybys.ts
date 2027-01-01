import { drawMeteor } from "./belt";
import { createChickenSprite, frames, wingbeatSeconds } from "./chickenSprite";

// Each lane cuts across one corner, behind the playable orbit.
const lanes = [
  { side: -1, end: -1, period: 4.7, phase: 0.39 },
  { side: 1, end: 1, period: 5.3, phase: 0.58 },
  { side: 1, end: -1, period: 3.6, phase: 0.77 },
  { side: -1, end: 1, period: 4.1, phase: 0.19 },
];

export function createNeptuneFlybys() {
  const panic = createChickenSprite(1);
  return function drawFlybys(
    c: CanvasRenderingContext2D,
    width: number,
    height: number,
    seconds: number,
    clearRadius: number,
    planetX: number,
    planetY: number,
  ) {
    const size = Math.min(140, width * 0.12, height * 0.1);
    const dx = width * 0.34;
    const dy = height * 0.48;
    for (const [i, lane] of lanes.entries()) {
      const { side, end, period, phase } = lane;
      const time = seconds / period + phase;
      const angle = Math.atan2(-end * dy, side * dx);
      // Private Panic flees ahead of the largest rock on alternate passes.
      for (let j = -1; j <= 2; j++) {
        const pass = time - j * 0.17;
        if (j === -1 && (i + Math.floor(pass)) % 2 !== 0) continue;
        const progress = pass - Math.floor(pass);
        const offset = j > 0 ? (j === 1 ? 0.6 : -0.35) * size : 0;
        const x = side * (width / 2 - dx * (1 - progress) + offset);
        const y = end * (height / 2 - dy * progress);
        // Fade out near the course, including when zooming or panning.
        const gap = Math.hypot(x - planetX, y - planetY) - clearRadius;
        const hudFade = (height / 2 - Math.abs(y) - height * 0.1) / size;
        const fade = Math.min(1, hudFade, (1 - progress) * 7, gap / size);
        if (fade <= 0) continue;
        c.save();
        c.translate(x, y);
        c.rotate(angle);
        if (j === -1) {
          const frame = Math.floor((seconds * frames) / wingbeatSeconds);
          c.globalAlpha *= 0.85 * fade;
          c.scale(size * 0.68, size * 0.68);
          // One panicked barrel roll as the meteor closes in.
          const roll = Math.min(1, Math.max(0, (progress - 0.38) * 4));
          const tilt = Math.PI * roll * roll * (3 - 2 * roll) * 2;
          panic.drawSprite(
            c,
            { x: 0, y: 0.1 * Math.sin(seconds * 9) },
            tilt + (side < 0 ? Math.PI : 0),
            side > 0,
            frame % frames,
          );
        } else {
          c.globalAlpha *= fade * (j === 0 ? 0.68 : 0.46);
          c.rotate(-0.75 * Math.PI);
          drawMeteor(
            c,
            (i + j) % 4,
            size / (1 + j),
            seconds * 1000 + i * 173 + j * 97,
          );
        }
        c.restore();
      }
    }
  };
}
