import sprite from "../assets/images/meteor.svg";

const meteor = new Image();
meteor.src = sprite;
export const blastDuration = 580;

// These are visual cues only. The physics step owns the fatal boundary.
export function drawBelt(
  c: CanvasRenderingContext2D,
  width: number,
  height: number,
  danger: number,
  time: number,
  opacity: number,
) {
  if (!meteor.naturalWidth) return;
  c.save();
  c.translate(-width / 2, -height / 2);
  for (let i = 0; i < 32; i++) {
    const side = i % 4;
    const along = (Math.floor(i / 4) / 8 + side * 0.31 + time * 0.00006) % 1;
    const depth = (0.03 + 0.12 * ((i * 0.37) % 1)) * (0.45 + danger);
    const x = side < 2 ? along : side === 2 ? depth : 1 - depth;
    const y = side >= 2 ? 1 - along : side === 0 ? depth : 1 - depth;
    const size =
      (12 + ((i * 13) % 29)) *
      (0.55 + 0.45 * danger) *
      Math.min(1, height / 450);
    c.globalAlpha =
      opacity * danger * 0.85 * Math.min(1, along * 12, (1 - along) * 12);
    c.drawImage(
      meteor,
      width * x - size / 2,
      height * y - size / 2,
      size,
      size,
    );
  }
  c.restore();
}

// Anchor the incoming meteor to the ship so braking backs it away again.
export function drawStrike(
  c: CanvasRenderingContext2D,
  danger: number,
  angle: number,
  span: number,
) {
  if (!meteor.naturalWidth) return;
  c.save();
  c.rotate(angle + 0.65 - Math.PI * 0.75);
  const travel = span * (1 - danger) + 10;
  const size = (18 + 34 * danger) * Math.min(1, span / 175);
  c.globalAlpha = Math.min(1, danger * 2);
  c.drawImage(meteor, travel - size * 0.3, -travel - size * 0.7, size, size);
  c.restore();
}

export function drawExplosion(c: CanvasRenderingContext2D, t: number) {
  c.save();
  c.globalAlpha = 1 - t;
  const radius = 30 + 72 * Math.sqrt(t);
  const flash = c.createRadialGradient(0, 0, 0, 0, 0, radius);
  flash.addColorStop(0, "#fffcd4");
  flash.addColorStop(0.35, "#ffae3d");
  flash.addColorStop(1, "#ff361000");
  c.fillStyle = flash;
  c.fillRect(-radius, -radius, 2 * radius, 2 * radius);
  c.lineCap = "round";
  for (let i = 0; i < 28; i++) {
    c.rotate(Math.PI / 14);
    c.strokeStyle = i % 2 ? "#fff6ae" : "#ff653b";
    c.lineWidth = 9 - 7 * t;
    c.beginPath();
    c.moveTo(65 * t, 0);
    c.lineTo(22 + t * (90 + ((i * 41) % 90)), 0);
    c.stroke();
  }
  c.restore();
}
