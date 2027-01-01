import { radius, windStrength, type Wind } from "../game/physics";

// Keep the ice streaks in world space so they follow the storm at any zoom.
export function drawWind(
  c: CanvasRenderingContext2D,
  wind: Wind,
  seconds: number,
) {
  c.save();
  c.lineCap = "round";
  const span = wind.outerRadius - radius;
  for (let i = 0; i < 42; i++) {
    const height = 0.1 + ((i * 17) % 42) / 52;
    const r = radius + height * span;
    const phase = (i * 0.618 + seconds * (0.62 + 0.13 * (i % 5))) % 1;
    const angle = wind.angle + (1 - 2 * phase) * wind.halfArc;
    const strength = windStrength(wind, r, angle);
    const tail = Math.min(0.08 + 0.05 * (i % 4), phase * 2 * wind.halfArc);
    c.globalAlpha = strength * 0.18;
    c.strokeStyle = "#64bcff";
    c.lineWidth = 6;
    c.beginPath();
    c.arc(0, 0, r, angle, angle + tail);
    c.stroke();
    c.globalAlpha = strength * 0.75;
    c.strokeStyle = "#b5edff";
    c.lineWidth = 1.6;
    c.stroke();
    c.fillStyle = "#efffff";
    c.beginPath();
    c.arc(r * Math.cos(angle), r * Math.sin(angle), 1.9, 0, 2 * Math.PI);
    c.fill();
  }
  c.restore();
}
