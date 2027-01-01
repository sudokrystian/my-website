import { overlaps, type Body } from "../../../shared/asteroids/asteroidPhysics";
import {
  createChickenSprite,
  frames,
  wingbeatSeconds,
} from "../../games/periapsis/rendering/chickenSprite";
import { drawFeathers } from "../../games/periapsis/rendering/feathers";

const delay = 1;

export function createFlyby(
  field: HTMLElement,
  marker: HTMLImageElement,
  probe: Readonly<Body>,
  role: HTMLElement | null,
  rocks: ReadonlyArray<{ active: boolean; body: Body }>,
) {
  const size = role ? 54 : 76;
  const crossing = role ? 3.2 : 2.36;
  const { image, drawSprite } = createChickenSprite(size);
  const canvas = document.createElement("canvas");
  canvas.className = "chicken-flight";
  canvas.setAttribute("aria-hidden", "true");
  const context = canvas.getContext("2d");
  if (!context) return;
  const c = context;
  const bird: Body = { x: 0, y: 0, vx: 0, vy: 0, radius: size * 0.3 };

  // Aim for the undisturbed flight path once. Moving Voyager can save the bird.
  const targetX = probe.x + probe.vx * (delay + crossing);
  const targetY = probe.y;
  let elapsed = 0;
  let impact: number | undefined;
  let sky = 0;

  function resize(width: number) {
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = canvas.height = Math.round(width * scale);
    canvas.style.width = canvas.style.height = width + "px";
    c.translate(canvas.width / 2, canvas.height / 2);
    c.scale(scale, scale);
  }

  function launch() {
    const start = (role ?? marker).getBoundingClientRect();
    const bounds = field.getBoundingClientRect();
    sky = -bounds.height / 2;
    bird.x = role
      ? -bounds.width / 2 - 7
      : start.left + start.width / 2 - (bounds.left + bounds.width / 2);
    bird.y =
      start.top +
      (role ? 0 : start.height / 2) -
      (bounds.top + bounds.height / 2);
    bird.vx = (targetX - bird.x) / crossing;
    bird.vy = (targetY - bird.y) / crossing;
    marker.dataset.launched = "true";
    if (!role) marker.hidden = true;
    resize(size * 1.5);
    field.append(canvas);
    elapsed = 0;
  }

  function stop() {
    canvas.remove();
    return false;
  }

  // Return false to release the sprite and canvas after this one flight.
  function update(dt: number): boolean {
    elapsed += dt;
    if (!marker.dataset.launched) {
      if (elapsed < delay || !image.complete) return true;
      if (!image.naturalWidth) return false;
      launch();
    }

    const progress = Math.min(1, (elapsed + dt / 2) / crossing);
    // On phones, climb beside the heading before curving over the portrait.
    const vx = bird.vx * (role ? 3 * progress ** 2 : 1);
    const vy = bird.vy * (role ? 1.5 - progress : 1);
    if (impact === undefined) {
      if (elapsed > crossing * 2) return stop();
      bird.x += vx * dt;
      bird.y += vy * dt;
      canvas.style.transform = `translate3d(${bird.x}px, ${bird.y}px, 0)`;
      if (
        overlaps(bird, probe) ||
        rocks.some((rock) => rock.active && overlaps(bird, rock.body))
      ) {
        impact = elapsed;
        resize(340);
      }
    }

    c.clearRect(-170, -170, 340, 340);
    if (impact !== undefined) {
      const age = elapsed - impact;
      if (age >= 1) return stop();
      drawFeathers(c, { x: 0, y: 0 }, age);
      return true;
    }

    const frame = Math.floor((elapsed * frames) / wingbeatSeconds) % frames;
    const angle = Math.atan2(vy, vx) * 0.6;
    c.save();
    c.globalAlpha =
      0.68 + 0.32 * Math.min(1, Math.max(0, (sky - bird.y + size) / size));
    const growth = Math.min(1, 0.35 + elapsed * 2.5);
    c.scale(growth, growth);
    drawSprite(c, { x: 0, y: 0 }, angle, true, frame);
    c.restore();
    return true;
  }

  return { update, stop };
}
