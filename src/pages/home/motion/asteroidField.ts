import {
  advance,
  resolveCollisions,
  overlaps,
  swipe,
  visibility,
  type Area,
  type Body,
} from "../../../shared/asteroids/asteroidPhysics";

import type { Field } from "../../../shared/asteroids/Asteroid";
import { createFlyby } from "./chickenFlyby";

type Cursor = { x: number; y: number; time: number };

export function startField(
  field: Field,
  voyager: HTMLDivElement,
  compact: boolean,
) {
  const probe: Body = { x: 0, y: 0, vx: 0, vy: 0, radius: 0 };
  const rocks = Array.from(field, ([element, shatter]) => ({
    element,
    shatter,
    button: element.querySelector("button")!,
    body: { x: 0, y: 0, vx: 0, vy: 0, radius: 0 } as Body,
    active: false,
    touchingProbe: false,
    rise: 0,
  })).filter(({ element }) => !compact || element.getClientRects().length);
  const row = voyager.parentElement!;
  const text = row.parentElement!.querySelector<HTMLElement>(".welcome-text")!;
  const page = row.closest("main")!;
  let area: Area;
  let content: Area;
  let readingArea: Area;
  let cursor: Cursor | undefined;
  let previous = performance.now();
  let frame: number;
  let lane = 0;

  function resize() {
    cursor = undefined;
    const old = area;
    // Allow the largest rock to clear the edge before wrapping.
    area = { width: page.clientWidth + 108, height: page.clientHeight };
    content = { width: row.clientWidth, height: row.clientHeight };
    // Let the fade extend into the outer 24px of the mobile text column.
    readingArea = compact
      ? { width: text.offsetWidth - 48, height: text.offsetHeight }
      : content;
    probe.radius = voyager.offsetWidth * 0.21;
    lane =
      Math.min(-34, (content.height - area.height + 138) / 4) -
      content.height / 2;
    if (old) {
      probe.x *= area.width / old.width;
      probe.y = compact ? lane : (probe.y * area.height) / old.height;
    } else {
      probe.x = area.width * 0.24;
      probe.y = compact ? lane : lane + 12;
      probe.vx = -area.width / (compact ? 54 : 118);
    }
    rocks.forEach((rock, i) => {
      const { element, button, body } = rock;
      body.radius = button.firstElementChild!.clientWidth * 0.4;
      if (old) {
        if (compact) {
          body.vx *= area.width / old.width;
          body.vy *= area.height / old.height;
        }
        body.x *= area.width / old.width;
        body.y *= area.height / old.height;
        return;
      }
      const style = getComputedStyle(element);
      const progress = -Number(style.getPropertyValue("--start"));
      const verticalSeconds =
        compact && Number(style.getPropertyValue("--vertical-seconds"));
      if (verticalSeconds) {
        body.x = (progress - 0.5) * area.width;
        body.y =
          (Number(style.getPropertyValue("--start-y")) - 0.5) * area.height;
        body.vx = area.width / parseFloat(style.getPropertyValue("--crossing"));
        body.vy = area.height / verticalSeconds;
        return;
      }
      if (compact) rock.rise = parseFloat(style.getPropertyValue("--rise"));
      const diagonal = i >= 8;
      const duration = diagonal
        ? i % 2
          ? 40
          : 34
        : parseFloat(style.getPropertyValue("--crossing"));
      const rise = diagonal
        ? (i % 2 ? -1 : 1) *
          Math.max(content.height / 2 + 34, area.height * 0.46 - 110)
        : 0;
      body.x = (progress - 0.5) * area.width;
      body.y = diagonal
        ? rise * (1 - 2 * progress)
        : element.offsetTop - content.height / 2;
      body.vx = area.width / duration;
      body.vy = (-2 * rise) / duration;
    });
  }

  function move(event: PointerEvent) {
    if (event.pointerType !== "mouse" || event.buttons) return;
    const next = {
      x: event.pageX - (area.width - 108) / 2,
      y: event.pageY - area.height / 2,
      time: event.timeStamp,
    };
    if (cursor && next.time - cursor.time < 120) {
      swipe(probe, cursor, next, (next.time - cursor.time) / 1000);
      for (const rock of rocks) {
        if (!compact && rock.active)
          swipe(rock.body, cursor, next, (next.time - cursor.time) / 1000);
      }
    }
    cursor = next;
  }

  function clearCursor() {
    cursor = undefined;
  }

  function update(now: number) {
    const dt = Math.min(0.05, Math.max(0, now - previous) / 1000);
    previous = now;
    advance(probe, area, dt, cursor);
    for (const rock of rocks) {
      const { button, body } = rock;
      rock.active =
        button.ariaDisabled !== "true" &&
        !(
          button === document.activeElement && button.matches(":focus-visible")
        );
      advance(body, area, dt, rock.active && !compact ? cursor : undefined);
      if (compact && body.vy === 0)
        body.y = lane - (2 * rock.rise * body.x) / area.width;
      // Count sustained contact once, even if a rock respawns alongside Voyager.
      const touching = overlaps(body, probe);
      if (rock.active && touching && !rock.touchingProbe) {
        rock.active = false;
        rock.shatter();
      }
      rock.touchingProbe = touching;
    }

    if (!compact) resolveCollisions(rocks);

    for (const rock of rocks) paint(rock.element, rock.body);
    paint(voyager, probe);
    if (flyby && !flyby.update(dt)) flyby = undefined;
    frame = requestAnimationFrame(update);
  }

  function paint(element: HTMLElement, body: Body) {
    const edge = Math.max(
      0,
      (area.height / 2 - Math.abs(body.y) - (compact ? 60 : 74)) /
        (compact ? 18 : 34),
    );
    // On phones the portrait leaves open sky on both sides above the text.
    const opacity =
      compact && body !== probe
        ? Math.min(
            edge,
            Math.max(
              0.2,
              visibility(
                body,
                readingArea,
                24,
                (content.height - readingArea.height) / 2,
              ),
            ),
          )
        : Math.min(edge, visibility(body, content, body === probe ? 18 : 54));
    element.style.setProperty(
      "--position",
      `translate3d(${body.x}px, ${body.y}px, 0)`,
    );
    element.style.setProperty("--visibility", String(opacity));
  }

  function resume() {
    cancelAnimationFrame(frame);
    clearCursor();
    previous = performance.now();
    if (!document.hidden) update(previous);
  }

  resize();
  const marker = text.querySelector<HTMLImageElement>(".banner-chicken")!;
  const role = compact ? text.querySelector<HTMLElement>("h1 span") : null;
  let flyby = marker.dataset.launched
    ? undefined
    : createFlyby(row, marker, probe, role, rocks);
  voyager.classList.add("simulating");
  for (const { element } of rocks) element.classList.add("simulating");
  const observer = new ResizeObserver(resize);
  observer.observe(row);
  observer.observe(page);
  window.addEventListener("pointermove", move);
  document.documentElement.addEventListener("pointerleave", clearCursor);
  window.addEventListener("scroll", clearCursor);
  document.addEventListener("visibilitychange", resume);
  resume();
  return () => {
    cancelAnimationFrame(frame);
    flyby?.stop();
    observer.disconnect();
    window.removeEventListener("pointermove", move);
    document.documentElement.removeEventListener("pointerleave", clearCursor);
    window.removeEventListener("scroll", clearCursor);
    document.removeEventListener("visibilitychange", resume);
    for (const element of [voyager, ...rocks.map((rock) => rock.element)]) {
      element.classList.remove("simulating");
      element.style.removeProperty("--position");
      element.style.removeProperty("--visibility");
    }
  };
}
