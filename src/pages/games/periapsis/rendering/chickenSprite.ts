import sprite from "../assets/images/private-panic.webp";

const columns = 8;
export const frames = 48;
export const wingbeatSeconds = 0.8;

export function createChickenSprite(size: number, captain = false) {
  const image = new Image();
  if (import.meta.env.DEV && captain) {
    void import("../assets/images/captain-spitfire.webp").then(
      ({ default: url }) => {
        image.src = url;
      },
    );
  } else {
    image.src = sprite;
  }
  function drawSprite(
    c: CanvasRenderingContext2D,
    point: { x: number; y: number },
    angle: number,
    facingRight: boolean,
    frame: number,
  ) {
    if (!image.naturalWidth) return;
    c.save();
    c.translate(point.x, point.y);
    c.rotate(angle);
    if (facingRight) c.scale(-1, 1);
    const tile = image.naturalWidth / columns;
    c.drawImage(
      image,
      (frame % columns) * tile,
      Math.floor(frame / columns) * tile,
      tile,
      tile,
      -size / 2,
      -size / 2,
      size,
      size,
    );
    c.restore();
  }

  return { image, drawSprite };
}
