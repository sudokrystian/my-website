import sprite from "../assets/images/blast.webp";

const blast = new Image();
blast.src = sprite;
export const blastDuration = 580;
const columns = 6;
const frames = 24;

export function drawExplosion(
  c: CanvasRenderingContext2D,
  progress: number,
  span: number,
) {
  const size = Math.min(244, span * 1.4);
  if (!blast.naturalWidth) {
    const radius = size * (0.1 + progress * 0.3);
    const flash = c.createRadialGradient(0, 0, 0, 0, 0, radius);
    flash.addColorStop(0, "#fffcd4");
    flash.addColorStop(0.35, "#ffae3d");
    flash.addColorStop(1, "#ff361000");
    c.globalAlpha = 1 - progress;
    c.fillStyle = flash;
    c.fillRect(-radius, -radius, 2 * radius, 2 * radius);
    return;
  }
  const tile = blast.naturalWidth / columns;
  const frame = Math.floor(progress * frames);
  c.drawImage(
    blast,
    (frame % columns) * tile,
    Math.floor(frame / columns) * tile,
    tile,
    tile,
    -size / 2,
    -size / 2,
    size,
    size,
  );
}
