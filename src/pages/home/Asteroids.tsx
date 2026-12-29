import {
  useEffect,
  useRef,
  useCallback,
  useState,
  type PointerEvent,
  type RefObject,
} from "react";
import { startField, type Field } from "./asteroidField";
import "./asteroids.scss";

function deflect(event: PointerEvent<HTMLButtonElement>) {
  const button = event.currentTarget;
  if (
    event.pointerType !== "mouse" ||
    button.closest(".simulating") ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    button.getAnimations().length
  )
    return;

  // One gentle bend per encounter. Leave the horizontal speed alone.
  const { top, height } = button.getBoundingClientRect();
  const lift = Math.min(16, height * 0.22);
  const offset = event.clientY < top + height / 2 ? lift : -lift;
  button.animate(
    [
      { translate: "0 0", easing: "ease-in-out" },
      { translate: `0 ${offset}px`, offset: 0.35, easing: "ease-in-out" },
      { translate: "0 0" },
    ],
    2600,
  );
}

function Asteroid({
  number,
  field,
}: {
  number: number;
  field: RefObject<Field>;
}) {
  const [broken, setBroken] = useState(false);
  const breakRock = useCallback(() => setBroken(true), []);
  const register = useCallback(
    (element: HTMLDivElement | null) => {
      if (!element) return;
      const active = field.current;
      active.set(element, breakRock);
      return () => {
        active.delete(element);
      };
    },
    [field, breakRock],
  );

  useEffect(() => {
    if (!broken) return;
    const timer = window.setTimeout(() => setBroken(false), 3500);
    return () => window.clearTimeout(timer);
  }, [broken]);

  return (
    <div className="asteroid-drift" ref={register}>
      <button
        type="button"
        aria-label={`Break asteroid ${number}`}
        aria-disabled={broken}
        onPointerEnter={deflect}
        onClick={breakRock}
      >
        {broken ? (
          <span className="fragments" aria-hidden="true">
            {Array.from({ length: 7 }, (_, i) => (
              <span key={i} />
            ))}
          </span>
        ) : (
          <span className="rock" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}

export default function Asteroids() {
  const field = useRef<Field>(new Map());

  useEffect(() => {
    const inactive = window.matchMedia(
      "(prefers-reduced-motion: reduce), (max-width: 760px), (max-width: 960px) and (orientation: portrait)",
    );
    const rocks = field.current;
    let stop: (() => void) | undefined;
    function sync() {
      stop?.();
      stop = inactive.matches ? undefined : startField(rocks);
    }
    sync();
    inactive.addEventListener("change", sync);
    return () => {
      stop?.();
      inactive.removeEventListener("change", sync);
    };
  }, []);

  return (
    <div className="asteroid-field">
      {Array.from({ length: 12 }, (_, i) => (
        <Asteroid key={i} number={i + 1} field={field} />
      ))}
    </div>
  );
}
