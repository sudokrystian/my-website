import interceptor from "../assets/images/interceptor.webp";

const ship = new Image();
ship.src = interceptor;

// Local coordinates match the Blender camera, with the nose along +X.
const silhouette = new Path2D(
  "M24 0 L6 5 L-14 19 L-12 10 L-15 10 L-15 5 L-10 5 L-10 -5 L-15 -5 L-15 -10 L-12 -10 L-14 -19 L6 -5 Z",
);
const plume = new Path2D("M0 -2.4 Q-0.7 -1.6 -1 0 Q-0.7 1.6 0 2.4 Z");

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
