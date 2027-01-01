import type { Field } from "../../../shared/asteroids/Asteroid";
import {
  advance,
  overlaps,
  resolveCollisions,
  swipe,
  visibility,
  type Body,
} from "../../../shared/asteroids/asteroidPhysics";
import { cardGravity } from "./cardGravity";

export function revealFossil(element: HTMLElement) {
  if (
    element.dataset.core !== "fossil" ||
    element.hasAttribute("data-revealed")
  )
    return false;
  element.setAttribute("data-revealed", "");
  return true;
}

// Choose once per asteroid, including its initial flight. Resizing keeps its core.
export function assignCore(element: HTMLElement, roll = Math.random()) {
  element.removeAttribute("data-revealed");
  if (roll < 0.15) element.dataset.core = "cyan";
  else if (roll < 0.3) element.dataset.core = "violet";
  else if (roll < 0.4) element.dataset.core = "fossil";
  else delete element.dataset.core;
}

export function startProjectField(
  field: Field,
  layer: HTMLElement,
  gallery: HTMLElement,
  compact: boolean,
) {
  const title = layer.parentElement!.querySelector("h1 span")!;
  const rocks = Array.from(field, ([element, shatter]) => ({
    element,
    shatter,
    button: element.querySelector("button")!,
    body: { x: 0, y: 0, vx: 0, vy: 0, radius: 0 },
    active: false,
    broken: false,
    revealed: false,
    separating: false,
  })).slice(0, compact ? 2 : 6);

  for (const { element } of rocks)
    if (!element.hasAttribute("data-revealed")) assignCore(element);

  let area = { width: 0, height: 0 };
  let origin = { x: 0, y: 0 };
  let heading: DOMRect;
  let cards: { element: Element; bounds: DOMRect }[] = [];
  let cursor: { x: number; y: number; time: number } | undefined;
  let frame: number;
  let previous = 0;
  let visible = true;
  let previousScroll = window.scrollY;

  // Vary approach speeds so the side lanes don't all hit the gallery together.
  const approachSpeeds = [24, 16, 5, 28, 12, 8];

  function launch(body: Body, i: number, initial: boolean) {
    const side = i % 2 ? 1 : -1;
    if (compact || (i < 2 && window.scrollY < 40)) {
      body.x = side * area.width * (i === 0 ? 0.06 : 0.3);
      body.y = -area.height / 2 + 32 + (compact ? 36 : 65) + i * 48;
      body.vx = -side * (compact ? 14 : 38);
      body.vy = side * (compact ? 2 : 3);
    } else {
      const gutter = area.width / 2 + cards[0].bounds.left;
      const inset = initial
        ? Math.min(gutter * (0.32 + (i % 3) * 0.13), gutter - 32)
        : 26;
      body.x = side * (area.width / 2 - inset);
      body.y = area.height * ((i + 0.5) / rocks.length - 0.5);
      body.vx = -side * approachSpeeds[i];
      body.vy = (i % 3 === 0 ? 1 : -1) * (22 + i * 4);
    }
  }

  // Cache layout in field coordinates. Scrolling only changes the vertical offset.
  function measure(element: Element) {
    const rect = element.getBoundingClientRect();
    return new DOMRect(
      rect.left - origin.x,
      rect.top - origin.y + (compact ? 0 : window.scrollY),
      rect.width,
      rect.height,
    );
  }

  function resize() {
    cursor = undefined;
    const rect = layer.getBoundingClientRect();
    origin = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    area = { width: rect.width + 64, height: rect.height + 64 };
    heading = measure(title);
    cards = compact
      ? []
      : Array.from(gallery.children, (element) => ({
          element,
          bounds: measure(element),
        }));
    rocks.forEach(({ body, button }, i) => {
      body.radius = button.firstElementChild!.clientWidth * 0.4;
      launch(body, i, true);
    });
  }

  function move(event: PointerEvent) {
    if (event.pointerType !== "mouse" || event.buttons) return;
    const next = {
      x: event.clientX - origin.x,
      y: event.clientY - origin.y,
      time: event.timeStamp,
    };
    if (cursor && next.time - cursor.time < 120) {
      for (const rock of rocks) {
        if (rock.active)
          swipe(rock.body, cursor, next, (next.time - cursor.time) / 1000);
      }
    }
    cursor = next;
  }

  function clearCursor() {
    cursor = undefined;
  }

  function update(now: number) {
    const dt = Math.max(0, Math.min(0.05, (now - previous) / 1000));
    previous = now;
    const scroll = compact ? 0 : window.scrollY;
    for (const [i, rock] of rocks.entries()) {
      const { body, button, element } = rock;
      rock.active = false;
      if (button.ariaDisabled === "true") {
        rock.broken = true;
        continue;
      }
      if (rock.broken) {
        assignCore(element);
        rock.revealed = false;
        rock.separating = false;
        body.radius = button.firstElementChild!.clientWidth * 0.4;
        launch(body, i, false);
        rock.broken = false;
      }
      if (!rock.revealed && element.hasAttribute("data-revealed")) {
        rock.revealed = true;
        rock.separating = true;
        body.radius = button.firstElementChild!.clientWidth * 0.4;
      }
      if (button === document.activeElement && button.matches(":focus-visible"))
        continue;
      rock.active = true;
      for (const card of cards) {
        if (
          cardGravity(body, card.bounds, scroll, dt, rock.revealed) &&
          scroll === previousScroll
        ) {
          rock.shatter();
          rock.active = false;
          if (!rock.revealed && element.hasAttribute("data-revealed")) {
            // Send the exposed fossil back into open space along its approach.
            const speed = Math.hypot(body.vx, body.vy);
            const rebound = Math.max(50, speed) / speed;
            body.vx *= -rebound;
            body.vy *= -rebound;
          }
          card.element.animate(
            [
              { boxShadow: "0 0 0 1px #91dbff99" },
              { boxShadow: "0 0 0 12px #91dbff00" },
            ],
            { duration: 550, easing: "ease-out" },
          );
          break;
        }
      }
      if (rock.active) advance(body, area, dt, cursor);
      const opacity = rock.revealed
        ? 1
        : visibility(
            body,
            heading,
            36,
            heading.y + heading.height / 2 - scroll,
            heading.x + heading.width / 2,
          );
      element.style.setProperty(
        "--position",
        `translate3d(${body.x}px, ${body.y}px, 0)`,
      );
      element.style.setProperty("--visibility", String(opacity));
      button.style.pointerEvents = opacity < 0.3 ? "none" : "";
    }
    previousScroll = scroll;
    // Two fossils revealed by the same collision must separate before recontact.
    for (const rock of rocks) {
      if (!rock.separating) continue;
      rock.separating = rocks.some(
        (other) =>
          other !== rock &&
          other.separating &&
          !other.broken &&
          overlaps(rock.body, other.body),
      );
      if (rock.separating) rock.active = false;
    }
    resolveCollisions(rocks);
    frame = requestAnimationFrame(update);
  }

  function resume() {
    cancelAnimationFrame(frame);
    clearCursor();
    previous = performance.now();
    if (visible && !document.hidden) frame = requestAnimationFrame(update);
  }

  const observer = new ResizeObserver(resize);
  observer.observe(layer);
  observer.observe(gallery);
  const intersection = compact
    ? new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        resume();
      })
    : undefined;
  intersection?.observe(layer);
  if (!compact) {
    window.addEventListener("pointermove", move);
    window.addEventListener("scroll", clearCursor);
    document.documentElement.addEventListener("pointerleave", clearCursor);
  }
  document.addEventListener("visibilitychange", resume);
  resize();
  resume();
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    intersection?.disconnect();
    window.removeEventListener("pointermove", move);
    window.removeEventListener("scroll", clearCursor);
    document.documentElement.removeEventListener("pointerleave", clearCursor);
    document.removeEventListener("visibilitychange", resume);
  };
}
