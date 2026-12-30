import cassiniUrl from "../assets/images/cassini.webp";

const probe = new Image();
probe.src = cassiniUrl;

// Coordinates follow Saturn's tilted equator, in planet radii.
export function drawCassini(
  c: CanvasRenderingContext2D,
  seconds: number,
  reducedMotion: boolean,
) {
  const time = reducedMotion ? 3 : ((seconds + 1.5) % 12) - 1.5;
  if (!probe.naturalWidth || time > 7) return;
  c.translate(-0.43 + 0.092 * time, -0.75 + 0.19 * time);
  c.rotate(0.82 - 0.04 * time);
  // Fade the last trace of the probe under the dense B ring.
  c.globalAlpha *= 0.92 * Math.min(1, (7 - time) / 0.85);
  c.drawImage(probe, -0.2, -0.2, 0.4, 0.4);
  if (reducedMotion) return;

  const pulse = Math.min(Math.abs(time - 1.25), Math.abs(time - 4.8));
  if (pulse >= 0.22) return;
  c.globalAlpha *= Math.cos(((pulse / 0.22) * Math.PI) / 2) ** 2;
  c.translate(0.088, -0.022);
  const gleam = c.createRadialGradient(0, 0, 0, 0, 0, 0.125);
  gleam.addColorStop(0, "#ffffff");
  gleam.addColorStop(0.3, "#e1f4ff99");
  gleam.addColorStop(1, "#c6ecff00");
  c.fillStyle = gleam;
  c.fillRect(-0.125, -0.125, 0.25, 0.25);
  c.fillStyle = "#fffdf1";
  c.fill(
    new Path2D(
      "M0 -.11 L.015 -.015 .09 0 .015 .015 0 .11 -.015 .015 -.09 0 -.015 -.015Z",
    ),
  );
}
