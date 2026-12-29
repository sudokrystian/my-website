import {
  useEffect,
  useRef,
  useCallback,
  useState,
  type RefObject,
} from "react";
import { startField, type Field } from "../motion/asteroidField";
import "../styles/asteroids.scss";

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
  const voyager = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const inactive = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compact = window.matchMedia(
      "(max-width: 760px), (max-width: 960px) and (orientation: portrait)",
    );
    const rocks = field.current;
    let stop: (() => void) | undefined;
    function sync() {
      stop?.();
      stop = inactive.matches
        ? undefined
        : startField(rocks, voyager.current!, compact.matches);
    }
    sync();
    inactive.addEventListener("change", sync);
    compact.addEventListener("change", sync);
    return () => {
      stop?.();
      inactive.removeEventListener("change", sync);
      compact.removeEventListener("change", sync);
    };
  }, []);

  return (
    <div className="asteroid-field">
      {Array.from({ length: 12 }, (_, i) => (
        <Asteroid key={i} number={i + 1} field={field} />
      ))}
      <div
        className="voyager"
        ref={voyager}
        role="img"
        aria-label="Voyager carrying the Golden Record"
      />
    </div>
  );
}
