import interceptor from "../assets/images/interceptor.webp";

const ship = new Image();
ship.src = interceptor;

// Local coordinates match the Blender camera, with the nose along +X.
const silhouette = new Path2D(
  "M24 0 L6 5 L-14 19 L-12 10 L-15 10 L-15 5 L-10 5 L-10 -5 L-15 -5 L-15 -10 L-12 -10 L-14 -19 L6 -5 Z",
);
const plume = new Path2D("M0 -2.4 Q-0.7 -1.6 -1 0 Q-0.7 1.6 0 2.4 Z");

// The leading edge heats up even when the pilot turns to brake.
export function drawPlasma(
  c: CanvasRenderingContext2D,
  direction: number,
  depth: number,
) {
  c.save();
  c.rotate(direction);
  c.globalAlpha = Math.min(1, depth * 2.6);
  const glow = c.createRadialGradient(6, 0, 9, 6, 0, 36);
  glow.addColorStop(0, "#ffcb64bd");
  glow.addColorStop(0.45, "#ff652681");
  glow.addColorStop(1, "#ff350000");
  c.fillStyle = glow;
  c.fillRect(-30, -36, 72, 72);
  const rim = c.createLinearGradient(-18, 0, 25, 0);
  rim.addColorStop(0, "#ff501000");
  rim.addColorStop(0.65, "#ff802d");
  rim.addColorStop(1, "#fff3bb");
  c.strokeStyle = rim;
  c.lineWidth = 1 + 3 * depth;
  c.beginPath();
  c.moveTo(-18, -24);
  c.bezierCurveTo(39, -22, 39, 22, -18, 24);
  c.stroke();
  c.restore();
}

export function fighter(
  c: CanvasRenderingContext2D,
  burning: boolean,
  now: number,
) {
  c.save();
  c.scale(0.94, 0.94);
  const length = burning ? 20 + 3 * Math.sin(now * 0.04) : 5;
  for (const y of [-7.65, 7.65]) {
    c.save();
    c.translate(-15, y);
    c.scale(length, 1);
    c.shadowBlur = 9;
    c.shadowColor = "#16bcff";
    c.fillStyle = "#21ccff";
    c.fill(plume);
    c.scale(0.74, 0.55);
    c.fillStyle = "#e3ffff";
    c.fill(plume);
    c.restore();
  }
  if (ship.complete && ship.naturalWidth) {
    c.drawImage(ship, -18, -22, 44, 44);
  } else {
    // Keep the heading visible even if the image is slow or unavailable.
    c.fillStyle = "#effaff";
    c.fill(silhouette);
  }
  c.restore();
}
