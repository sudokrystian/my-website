import {
  createChickenSprite,
  frames,
  wingbeatSeconds,
} from "../../games/periapsis/rendering/chickenSprite";

// Coordinates in the 1000 × 500 artwork, relative to the centre of the shadow.
const horizon = 94;
const tile = 160;

function ease(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

export function flightAt(t: number) {
  const approach = ease(t / 1.65);
  const escape = ease((t - 1.65) / 1.1);
  const fall = Math.max(0, (t - 2.75) / 2.13);
  return {
    radius: 484 - 232 * approach + 76 * escape - 510 * fall ** 2,
    angle: -0.16 - 0.35 * approach + 0.12 * escape + 1.04 * fall ** 2,
    turn: ease((t - 1.4) / 0.45),
    stretch: ease((t - 3) / 1.04),
    frame:
      Math.floor(
        ((t + Math.max(0, t - 1.5) * 0.8) * frames) / wingbeatSeconds,
      ) % frames,
  };
}

// Pull the near side in faster than the far side. Thin and curve each strip
// independently so the tail disappears across the rim before the helmet.
function stretchBird(
  c: CanvasRenderingContext2D,
  bird: HTMLCanvasElement,
  size: number,
  pull: number,
) {
  const x = (u: number) =>
    size * (u - 0.5 + pull * (0.65 * u - 1.35 * (1 - u) ** 2));
  for (let i = 0; i < tile; i += 2) {
    const u = i / tile;
    const height = size * (1 - pull * (0.96 - u * 0.23));
    const bend = size * pull * 0.34 * (1 - u) ** 2;
    c.drawImage(
      bird,
      i,
      0,
      2,
      tile,
      x(u),
      bend - height / 2,
      x(u + 2 / tile) - x(u) + 1,
      height,
    );
  }
}

export function playCapture(canvas: HTMLCanvasElement) {
  const width = canvas.clientWidth;
  if (!width) return () => {};
  const bird = document.createElement("canvas");
  bird.width = bird.height = tile;
  const sprite = bird.getContext("2d");
  const c = canvas.getContext("2d");
  if (!sprite || !c) return () => {};
  const { image, drawSprite } = createChickenSprite(tile);
  const size = width < 200 ? 258 : 174;
  canvas.width = Math.round(width * Math.min(devicePixelRatio, 2));
  canvas.height = Math.round(canvas.width / 2);
  c.scale(canvas.width / 1000, canvas.height / 500);
  c.translate(495, 255);

  let request = 0;
  let start = 0;
  function stop() {
    image.onload = null;
    cancelAnimationFrame(request);
    canvas.width = 0;
  }

  function animate(now: number) {
    if (!start) start = now + 800;
    const t = (now - start) / 1000;
    if (t >= 5) return stop();
    request = requestAnimationFrame(animate);
    if (t < 0 || !c || !sprite) return;
    const { radius, angle, turn, stretch, frame } = flightAt(t);
    c.clearRect(-495, -255, 1000, 500);
    c.save();
    c.rotate(angle);
    c.globalAlpha = ease(t / 0.6);
    c.beginPath();
    // Clip at the near rim so the stretched tail cannot emerge on the far side.
    c.arc(0, 0, horizon, -Math.PI / 2, Math.PI / 2);
    c.lineTo(0, 500);
    c.lineTo(800, 500);
    c.lineTo(800, -500);
    c.lineTo(0, -500);
    c.clip();
    c.translate(radius, 0);
    sprite.clearRect(0, 0, tile, tile);
    drawSprite(sprite, { x: tile / 2, y: tile / 2 }, 0, turn > 0.5, frame);
    c.rotate((-angle * (1 - turn) + Math.sin(t * 5) * 0.09) * (1 - stretch));
    if (stretch > 0) {
      stretchBird(c, bird, size, stretch);
    } else {
      c.scale(1 - 0.7 * Math.sin(turn * Math.PI), 1);
      c.drawImage(bird, -size / 2, -size / 2, size, size);
    }
    c.restore();
    if (t > 4) {
      c.save();
      c.rotate(angle + 0.1);
      c.translate(horizon, 0);
      c.globalAlpha = Math.sin((t - 4) * Math.PI) ** 2;
      const glow = c.createRadialGradient(0, 0, 0, 0, 0, 42);
      glow.addColorStop(0, "white");
      glow.addColorStop(0.25, "#ffeead");
      glow.addColorStop(1, "#928cff00");
      c.fillStyle = glow;
      c.fillRect(-42, -42, 84, 84);
      c.restore();
    }
  }

  image.onload = () => {
    request = requestAnimationFrame(animate);
  };
  return stop;
}
