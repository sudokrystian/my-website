import junoUrl from "../assets/images/juno.svg";

const probe = new Image();
probe.src = junoUrl;

export function drawJuno(
  c: CanvasRenderingContext2D,
  radius: number,
  seconds: number,
  reducedMotion: boolean,
) {
  if (!probe.naturalWidth) return;
  const time = reducedMotion ? 3 : seconds;
  const phase = 0.62 - time * 0.28;
  const depth = Math.cos(phase);
  if (depth <= 0) return; // Far side of the orbit.

  // Follow the same tilted polar axis as Jupiter's cloud bands.
  const along = 1.24 * Math.sin(phase);
  const x = 0.28 * along + 0.12 * depth;
  const y = 0.96 * along - 0.035 * depth;
  c.save();
  c.scale(radius, radius);
  c.beginPath();
  c.arc(0, 0, 1, 0, Math.PI * 2);
  c.clip();
  c.translate(x, y);

  // Canvas shadows use device pixels even inside the world transform.
  const pixels = c.getTransform().a;
  c.shadowColor = "rgba(45, 19, 16, 0.45)";
  c.shadowOffsetX = pixels * 0.075;
  c.shadowOffsetY = pixels * 0.05;
  c.shadowBlur = pixels * 0.035;
  c.globalAlpha *= 0.9 * Math.min(1, depth * 2);
  c.scale(1, 0.84);
  c.rotate(0.35 + time * 0.2);
  c.drawImage(probe, -0.21, -0.21, 0.42, 0.42);
  c.restore();
}
