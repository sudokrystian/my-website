import {
  fireTick,
  puffStart,
  spitRadius,
  warningTicks,
  type Shot,
} from "../game/spitfire";
import { dt } from "../game/physics";
import { frames } from "./chickenSprite";

// 48 flight frames at 60 fps, followed by 72 attack frames at 30 fps.
export function captainFrame(
  tick: number,
  reduced: boolean,
  flightTick = tick,
) {
  const age = tick - puffStart;
  if (age < 0 || age >= 72 * 4)
    return reduced ? 0 : Math.floor(flightTick / 2) % frames;
  if (reduced) return age < warningTicks ? 89 : 94;
  return frames + Math.floor(age / 4);
}

// Pitch the beak up, overshoot, then settle without moving the hitbox.
export function patrolRecoil(tick: number) {
  const t = (tick - fireTick) * dt;
  if (t <= 0 || t >= 0.5) return 0;
  return -0.85 * Math.sin(6 * Math.PI * t) * Math.exp(-7 * t);
}

export function drawCharge(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  tick: number,
) {
  const charge = (tick - puffStart) / warningTicks;
  if (charge < 0 || charge >= 1) return;
  c.save();
  c.beginPath();
  c.arc(x, y, 52, 0, 2 * Math.PI);
  c.lineWidth = 3;
  c.strokeStyle = "#97ff7e55";
  c.stroke();
  c.beginPath();
  c.arc(x, y, 52, -Math.PI / 2, (2 * charge - 0.5) * Math.PI);
  c.strokeStyle = "#aaff6c";
  c.lineWidth = 5;
  c.stroke();
  c.restore();
}

export function drawSpit(
  c: CanvasRenderingContext2D,
  shot: Shot,
  tick: number,
  reduced: boolean,
) {
  const age = tick - fireTick;
  const sinceHit = (age - shot.path.length + 1) * dt;
  if (sinceHit >= 0.32 || (sinceHit >= 0 && !shot.splash)) return;
  const point = shot.path[Math.min(age, shot.path.length - 1)];
  c.save();
  c.translate(point.x, point.y);
  c.rotate(shot.angle);
  if (sinceHit >= 0) {
    const t = sinceHit / 0.32;
    c.globalAlpha = 1 - t;
    c.fillStyle = "#94ff48";
    for (let i = -4; i <= 4; i++) {
      const length = reduced ? 6 : t * (i % 2 ? 52 : 34);
      c.beginPath();
      c.arc(
        -length * Math.cos(i * 0.42),
        length * Math.sin(i * 0.42),
        6 - 4 * t,
        0,
        2 * Math.PI,
      );
      c.fill();
    }
  } else {
    const glow = c.createRadialGradient(0, 0, 2, 0, 0, 36);
    glow.addColorStop(0, "#caff72");
    glow.addColorStop(0.35, "#55ff41a6");
    glow.addColorStop(1, "#35ff5000");
    c.fillStyle = glow;
    c.fillRect(-36, -36, 72, 72);
    c.fillStyle = "#74ff38";
    c.beginPath();
    c.moveTo(-Math.min(32, 10 + age * 2), 0);
    c.arc(0, 0, spitRadius, -1.95, 1.95);
    c.fill();
    c.fillStyle = "#f4ffd8";
    c.beginPath();
    c.ellipse(2, -3, 5, 3, 0, 0, 2 * Math.PI);
    c.fill();
  }
  c.restore();
}
